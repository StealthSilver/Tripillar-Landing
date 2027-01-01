import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/** What the hero tower and the closing monument share: light, materials, camera and the animation loop. */

/** The hairline left between neighbouring blocks. */
export const GAP = 0.03;

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const outQuint = (v: number) => 1 - (1 - v) ** 5;
export const inOut = (v: number) => (v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2);
export const smooth = (v: number) => v * v * (3 - 2 * v);

export function canvasTexture(width: number, height: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (context) draw(context);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** The size the camera must fit, in scene units, and the direction it looks from. */
type View = { fov: number; width: number; height: number; centre: number; yaw: number; pitch: number };

export function createStage(stage: HTMLElement, view: View) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
  stage.append(renderer.domElement);

  const scene = new THREE.Scene();
  // Warm light all round, so the shaded sides stay peach instead of turning grey.
  scene.add(new THREE.HemisphereLight("#fff8f0", "#ffc08c", 2.25));
  const sun = new THREE.DirectionalLight("#fff6ee", 1.0);
  sun.position.set(-3.2, 9, 2.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 7;
  sun.shadow.blurSamples = 20;
  sun.shadow.bias = -0.0004;
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 5, bottom: -5, near: 1, far: 20 });
  const front = new THREE.DirectionalLight("#fff0e2", 0.85);
  front.position.set(-1, 1, 6);
  scene.add(sun, front);

  const disposables: { dispose: () => void }[] = [renderer, sun.shadow];
  const keep = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item);
    return item;
  };
  /** `glow` lifts strong colours, which the warm light would otherwise dull. */
  const paint = (color: string, glow = 0) =>
    keep(new THREE.MeshPhysicalMaterial({ color, emissive: color, emissiveIntensity: glow, vertexColors: true, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.4, transparent: true }));
  /** Colours a shape so that it deepens towards its foot. `glow` lightens chosen points. */
  const shade = <T extends THREE.BufferGeometry>(geometry: T, foot: string, glow?: (i: number) => number) => {
    geometry.computeBoundingBox();
    const { min, max } = geometry.boundingBox!;
    const { position } = geometry.attributes;
    const low = new THREE.Color(foot);
    const white = new THREE.Color("#fff");
    const colour = new THREE.Color();
    const colours = new Float32Array(position.count * 3);
    for (let i = 0; i < position.count; i++) {
      colour.lerpColors(low, white, (position.getY(i) - min.y) / (max.y - min.y));
      if (glow) colour.multiplyScalar(glow(i));
      colour.toArray(colours, i * 3);
    }
    geometry.setAttribute("color", new THREE.BufferAttribute(colours, 3));
    return keep(geometry);
  };
  /** A rounded block that catches the light along its edges. */
  const blockGeometry = (w: number, h: number, d: number, radius: number, foot: string) => {
    const geometry = new RoundedBoxGeometry(w - GAP, h - GAP, d - GAP, 5, radius);
    const { normal } = geometry.attributes;
    return shade(geometry, foot, (i) => {
      const flat = Math.max(Math.abs(normal.getX(i)), Math.abs(normal.getY(i)), Math.abs(normal.getZ(i)));
      return 1 + (1 - flat) * 1.1;
    });
  };
  const addMesh = (geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const camera = new THREE.PerspectiveCamera(view.fov, 1, 1, 90);
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = stage;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Fit the height, or the width on narrow screens.
    const distance = Math.max(view.height, view.width / camera.aspect) / 2 / Math.tan((view.fov * Math.PI) / 360);
    camera.position
      .set(Math.sin(view.yaw) * Math.cos(view.pitch), Math.sin(view.pitch), Math.cos(view.yaw) * Math.cos(view.pitch))
      .multiplyScalar(distance);
    camera.position.y += view.centre;
    camera.lookAt(0, view.centre, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  };

  /** Where the mouse is, from -1 to 1 each way. */
  const pointer = { x: 0, y: 0 };

  /** Calls `draw` on every frame while the stage is on screen. Returns a clean-up function. */
  const run = (draw: (seconds: number) => void, delay = 0) => {
    let frame = 0;
    let last = 0;
    let elapsed = -delay;
    const tick = (now: number) => {
      elapsed += Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(Math.max(0, elapsed));
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (frame || still) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / innerWidth) * 2 - 1;
      pointer.y = (e.clientY / innerHeight) * 2 - 1;
    };
    const sizes = new ResizeObserver(() => {
      resize();
      if (!frame) draw(Math.max(0, elapsed));
    });
    const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));

    resize();
    sizes.observe(stage);
    visibility.observe(stage);
    if (!still) addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      stop();
      sizes.disconnect();
      visibility.disconnect();
      removeEventListener("pointermove", onPointer);
      disposables.forEach((item) => item.dispose());
      renderer.domElement.remove();
    };
  };

  return { scene, camera, renderer, still, pointer, keep, paint, shade, blockGeometry, addMesh, run };
}
