import {
  CapsuleGeometry,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshLambertMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  Shape,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from "three";

/**
 * Three pillars joined by stairs, ending in the arrow from the Tripillar logo.
 * People climb the route; the sun follows the pointer, so the shadows sweep like a sundial.
 */

export type TimeOfDay = "day" | "dusk";

type Look = {
  sun: string;
  sunIntensity: number;
  sky: string;
  bounce: string;
  ambient: number;
  shadow: string;
  shadowOpacity: number;
  azimuth: number; // degrees; 0 = towards the viewer, negative = from the left
  elevation: number;
  person: string[];
};

const LOOKS: Record<TimeOfDay, Look> = {
  day: {
    sun: "#fff3df", sunIntensity: 3.3, sky: "#dbe9f5", bounce: "#ffc79a", ambient: 1.7,
    shadow: "#3c4a6b", shadowOpacity: 0.3, azimuth: -46, elevation: 38,
    person: ["#2c1319", "#ffffff", "#2f5d8a"],
  },
  dusk: {
    sun: "#ffb067", sunIntensity: 3.4, sky: "#8a5a86", bounce: "#c2452a", ambient: 1.1,
    shadow: "#1a0710", shadowOpacity: 0.5, azimuth: 58, elevation: 20,
    person: ["#ffe9d2", "#ffffff", "#f6b04e"],
  },
};

const MARIGOLD = "#f6a63f";
const ORANGE = "#ee7d2b";
const RED = "#c8301c";

/** Where people can stand: [x, y] corners of the route from the ground to the arrow. */
const ROUTE = {
  ground: -21,
  stair1: { x0: -9.6, y0: 0, x1: -6, y1: 3.2, steps: 10 },
  stair2: { x0: -3.6, y0: 3.2, x1: -0.6, y1: 5.9, steps: 9 },
  stair3: { x0: 1.8, y0: 5.9, x1: 3.95, y1: 7.7, steps: 6 },
  end: 4.7,
};
type Stair = typeof ROUTE.stair1;

function stairShape({ x0, y0, x1, y1, steps }: Stair, thickness: number | "solid") {
  const run = (x1 - x0) / steps;
  const rise = (y1 - y0) / steps;
  const s = new Shape();
  s.moveTo(x0, thickness === "solid" ? 0 : y0 - thickness);
  for (let i = 0; i < steps; i++) {
    s.lineTo(x0 + i * run, y0 + (i + 1) * rise);
    s.lineTo(x0 + (i + 1) * run, y0 + (i + 1) * rise);
  }
  s.lineTo(x1, thickness === "solid" ? 0 : y1 - thickness);
  s.closePath();
  return s;
}

function archedPillar(x0: number, x1: number, height: number, opening: number, spring: number) {
  const mid = (x0 + x1) / 2;
  const r = opening / 2;
  const s = new Shape();
  s.moveTo(x0, 0);
  s.lineTo(mid - r, 0);
  s.lineTo(mid - r, spring);
  s.absarc(mid, spring, r, Math.PI, 0, true);
  s.lineTo(mid + r, 0);
  s.lineTo(x1, 0);
  s.lineTo(x1, height);
  s.lineTo(x0, height);
  s.closePath();
  return s;
}

function arrowShape(cx: number) {
  const right: [number, number][] = [
    [0, 12.4], [2.05, 9.2], [0.8, 9.2], [0.8, 3.7], [2.05, 2.5], [2.05, 0], [0, 1.9],
  ];
  const s = new Shape();
  right.forEach(([x, y], i) => (i ? s.lineTo(cx + x, y) : s.moveTo(cx + x, y)));
  right.slice(1, -1).reverse().forEach(([x, y]) => s.lineTo(cx - x, y));
  s.closePath();
  return s;
}

function heightAt(x: number) {
  for (const st of [ROUTE.stair1, ROUTE.stair2, ROUTE.stair3]) {
    const lead = ((st.x1 - st.x0) / st.steps) * 0.34;
    if (x < st.x0) {
      const lift = Math.max(0, 1 - (st.x0 - x) / lead);
      return st.y0 + (lift * (st.y1 - st.y0)) / st.steps;
    }
    if (x < st.x1) {
      const u = ((x - st.x0) / (st.x1 - st.x0)) * st.steps;
      const i = Math.floor(u);
      // Stand on the tread, then lift to the next one over the last third of the stride.
      const lift = Math.max(0, (u - i - 0.66) / 0.34);
      const climbed = Math.min(st.steps, i + 1 + (i + 1 < st.steps ? lift : 0));
      return st.y0 + (climbed / st.steps) * (st.y1 - st.y0);
    }
  }
  return ROUTE.stair3.y1;
}

const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);

export function createMonument(
  canvas: HTMLCanvasElement,
  { time, still }: { time: TimeOfDay; still: boolean },
) {
  const look = LOOKS[time];
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  scene.add(new HemisphereLight(look.sky, look.bounce, look.ambient));

  const sun = new DirectionalLight(look.sun, look.sunIntensity);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 2;
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 18, bottom: -18, near: 1, far: 110 });
  sun.target.position.set(-1.5, 3, 0);
  scene.add(sun, sun.target);

  // The floor only catches shadows, so the page's own gradient shows through.
  const floor = new Mesh(
    new PlaneGeometry(160, 160),
    new ShadowMaterial({ color: new Color(look.shadow), opacity: look.shadowOpacity }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const parts: Group[] = [];
  const add = (delay: number, blocks: [Shape, number, string][]) => {
    const g = new Group();
    g.userData.delay = delay;
    for (const [shape, depth, color] of blocks) {
      const geo = new ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 40 });
      geo.translate(0, 0, -depth / 2);
      const mesh = new Mesh(geo, new MeshLambertMaterial({ color }));
      mesh.castShadow = mesh.receiveShadow = true;
      g.add(mesh);
    }
    parts.push(g);
    scene.add(g);
  };
  add(0, [
    [stairShape(ROUTE.stair1, "solid"), 1.7, MARIGOLD],
    [archedPillar(-6, -3.6, 3.2, 1.2, 1.5), 2.6, MARIGOLD],
  ]);
  add(0.22, [
    [stairShape(ROUTE.stair2, 0.55), 1.5, ORANGE],
    [archedPillar(-0.6, 1.8, 5.9, 1.2, 3.9), 2.6, ORANGE],
  ]);
  add(0.44, [
    [stairShape(ROUTE.stair3, 0.55), 1.3, RED],
    [arrowShape(ROUTE.end), 1.7, RED],
  ]);

  const body = new CapsuleGeometry(0.17, 0.42, 6, 14);
  body.translate(0, 0.38, 0);
  const head = new SphereGeometry(0.15, 18, 14);
  head.translate(0, 0.95, 0);
  const people = Array.from({ length: 6 }, (_, i) => {
    const material = new MeshLambertMaterial({ color: look.person[i % look.person.length] });
    const g = new Group();
    for (const geo of [body, head]) {
      const m = new Mesh(geo, material);
      m.castShadow = true;
      g.add(m);
    }
    g.position.z = i % 2 ? 0.28 : -0.22;
    scene.add(g);
    return g;
  });

  const camera = new PerspectiveCamera(20, 1, 1, 200);
  const focus = new Vector3(-1.5, 5.6, 0);

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(w, h, false);
    const aspect = w / h;
    const wide = w >= 900;

    // Share of the canvas the monument may fill, and where its centre sits.
    const [fillW, fillH, cx, cy] =
      time === "dusk" ? [wide ? 0.6 : 0.94, 0.8, 0.5, 0.52]
      : wide ? [0.56, 0.74, 0.7, 0.53]
      : [0.96, 0.5, 0.5, 0.735];
    const visible = Math.max(14 / fillH, 17.5 / fillW / aspect);
    const dist = visible / 2 / Math.tan((camera.fov * Math.PI) / 360);
    const az = (-24 * Math.PI) / 180;
    const el = (13 * Math.PI) / 180;
    camera.position.set(
      focus.x + dist * Math.sin(az) * Math.cos(el),
      focus.y + dist * Math.sin(el),
      dist * Math.cos(az) * Math.cos(el),
    );
    camera.aspect = aspect;
    camera.far = dist + 120;
    camera.lookAt(focus);
    camera.setViewOffset(w, h, (0.5 - cx) * w, (0.5 - cy) * h, w, h);
    if (still) render();
  }

  let pointer = 0; // -1..1
  let swing = still ? 0 : -1.3;
  let clock = still ? 20 : 0;

  function render() {
    const a = ((look.azimuth + swing * 24) * Math.PI) / 180;
    const e = ((look.elevation - Math.abs(swing) * 6) * Math.PI) / 180;
    sun.position.set(
      sun.target.position.x + 50 * Math.sin(a) * Math.cos(e),
      sun.target.position.y + 50 * Math.sin(e),
      50 * Math.cos(a) * Math.cos(e),
    );
    for (const g of parts) g.scale.y = Math.max(0.0001, easeOut((clock - 0.15 - g.userData.delay) / 1.5));

    const length = ROUTE.end - ROUTE.ground;
    people.forEach((p, i) => {
      const x = ROUTE.ground + ((clock * 0.5 + (i * length) / people.length + 1.5) % length);
      p.position.x = x;
      p.position.y = heightAt(x) + Math.abs(Math.sin(x * 7)) * 0.05;
      p.visible = clock > 1.7 || x < ROUTE.stair1.x0;
    });
    renderer.render(scene, camera);
  }

  let frame = 0;
  let last = 0;
  function tick(now: number) {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
    last = now;
    clock += dt;
    swing += (pointer - swing) * (1 - Math.exp(-dt * 2.2));
    render();
    frame = requestAnimationFrame(tick);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  if (still) render();

  return {
    /** -1 (left edge) to 1 (right edge). */
    setPointer(x: number) {
      pointer = x;
    },
    setRunning(on: boolean) {
      if (still || on === frame > 0) return;
      if (on) {
        last = 0;
        frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.traverse((o) => {
        if (o instanceof Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      sun.dispose();
      renderer.dispose();
    },
  };
}
