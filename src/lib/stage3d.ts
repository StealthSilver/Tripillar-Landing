import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/** The studio every 3D object on the site is shown in: soft light, one satin finish, the camera and the animation loop. */

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const outQuint = (v: number) => 1 - (1 - v) ** 5;
/** Settles with the smallest overshoot. */
export const outBack = (v: number) => 1 + 2.1 * (v - 1) ** 3 + 1.1 * (v - 1) ** 2;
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

/** A time by which every object has long been built, and the turning one faces the front again. */
const BUILT = (2 * Math.PI) / 0.16;

/** The size the camera must fit, in scene units, and the direction it looks from. Read again on every resize. */
export type View = { fov: number; width: number; height: number; centre: number; yaw: number; pitch: number };

/** Sets a view to what it takes to see everything in `root`, with a margin. */
export function frame(view: View, root: THREE.Object3D, margin = 1.14) {
  const [yawSin, yawCos, pitchSin, pitchCos] = [Math.sin(view.yaw), Math.cos(view.yaw), Math.sin(view.pitch), Math.cos(view.pitch)];
  const right = new THREE.Vector3(yawCos, 0, -yawSin);
  const up = new THREE.Vector3(-yawSin * pitchSin, pitchCos, -yawCos * pitchSin);
  const seen = new THREE.Box2();
  const corner = new THREE.Vector3();
  root.updateMatrixWorld(true);
  root.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.geometry.computeBoundingBox();
    const { min, max } = object.geometry.boundingBox as THREE.Box3;
    for (let i = 0; i < 8; i++) {
      corner.set(i & 1 ? max.x : min.x, i & 2 ? max.y : min.y, i & 4 ? max.z : min.z).applyMatrix4(object.matrixWorld);
      seen.expandByPoint(new THREE.Vector2(corner.dot(right), corner.dot(up)));
    }
  });
  const size = seen.getSize(new THREE.Vector2());
  view.width = size.x * margin;
  view.height = size.y * margin;
  view.centre = (seen.min.y + seen.max.y) / 2 / pitchCos;
}

export function createStage(stage: HTMLElement, view: View) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  // Keeps the brand colours true while bright edges roll off softly.
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
  stage.append(renderer.domElement);

  const scene = new THREE.Scene();
  const studio = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const surroundings = studio.fromScene(room, 0.05);
  room.dispose();
  studio.dispose();
  scene.environment = surroundings.texture;
  scene.environmentIntensity = 0.5;
  // Warm light all round, so the shaded sides stay peach instead of turning grey.
  scene.add(new THREE.HemisphereLight("#fffaf5", "#ffc79a", 1.25));
  const sun = new THREE.DirectionalLight("#fff4ea", 1.75);
  sun.position.set(-3.6, 9, 4.2);
  sun.castShadow = true;
  // Phones show the objects small, where a quarter of the shadow detail looks the same.
  const detail = Math.min(innerWidth, innerHeight) < 700 ? 1024 : 2048;
  sun.shadow.mapSize.set(detail, detail);
  sun.shadow.radius = detail / 340;
  sun.shadow.blurSamples = 20;
  sun.shadow.bias = -0.0005;
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 5, bottom: -5, near: 1, far: 20 });
  scene.add(sun);

  const disposables: { dispose: () => void }[] = [surroundings, sun.shadow, renderer];
  const keep = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item);
    return item;
  };
  /** The satin finish. `glow` lifts strong colours, which the warm light would otherwise dull. */
  const paint = (color: string | THREE.Color, glow = 0) =>
    keep(
      new THREE.MeshPhysicalMaterial({
        color,
        emissive: color,
        emissiveIntensity: glow,
        roughness: 0.48,
        clearcoat: 0.35,
        clearcoatRoughness: 0.35,
      }),
    );
  const addMesh = (geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  /** A soft shadow on the ground, so nothing floats. `round` is how round its corners are, from 0 to 1. */
  const addGround = (width: number, depth: number, y: number, round = 0.3, strength = 0.42) => {
    const map = keep(
      canvasTexture(512, 512, (c) => {
        // Only the blurred shadow lands on the canvas; the shape itself is drawn outside it.
        c.shadowColor = `rgba(122,62,24,${strength})`;
        c.shadowBlur = 60;
        c.shadowOffsetX = 1024;
        c.beginPath();
        c.roundRect(116 - 1024, 116, 280, 280, round * 140);
        c.fill();
      }),
    );
    const ground = new THREE.Mesh(
      keep(new THREE.PlaneGeometry((width * 512) / 280, (depth * 512) / 280)),
      keep(new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false })),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = y;
    scene.add(ground);
    return ground;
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

  /**
   * Calls `draw` on every frame while the stage is on screen. Returns a clean-up function.
   * If the still from Live.tsx is already showing, the object starts out built and fades in over it.
   */
  const run = (draw: (seconds: number) => void, delay = 0) => {
    let frame = 0;
    let last = 0;
    let elapsed = -delay;
    let stopped = false;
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
    // The shaders compile in the background where the browser can, so the page doesn't freeze while they do.
    const begin = () => {
      if (stopped) return;
      const picture = stage.parentElement?.querySelector("[data-still]");
      const seen = picture && Number(getComputedStyle(picture).opacity) > 0.05;
      if (seen) elapsed = BUILT;
      stage.dataset.live = seen ? "fade" : "build";
      sizes.observe(stage);
      visibility.observe(stage);
    };
    renderer.compileAsync(scene, camera).then(begin, begin);
    if (!still) addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      stopped = true;
      stop();
      sizes.disconnect();
      visibility.disconnect();
      removeEventListener("pointermove", onPointer);
      disposables.forEach((item) => item.dispose());
      renderer.domElement.remove();
    };
  };

  return { scene, camera, renderer, still, pointer, keep, paint, addMesh, addGround, run };
}
