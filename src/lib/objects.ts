import * as THREE from "three";
import type { Scene } from "./site";
import { ball, extrude, gable, mix, panel, post, slab, tube } from "./shapes";
import { clamp, createStage, frame, outBack, outQuint, smooth, type View } from "./stage3d";

/** The 3D object at the top of each inner page. Every scene is built in the page's colour, on the same plinth. */

type At = [x: number, y: number, z: number];

/** How wide and deep the plinth is, unless a scene asks for its own. */
const PLINTH = [3.9, 3.3];

function toolsFor(three: ReturnType<typeof createStage>, root: THREE.Group, color: string) {
  const { keep, paint, addMesh } = three;
  const paints = {
    white: paint("#fffdfb"),
    cream: paint("#fff3e8"),
    pale: paint(mix(color, 0.72), 0.04),
    light: paint(mix(color, 0.42), 0.05),
    main: paint(color, 0.08),
    deep: paint(mix(color, -0.32), 0.04),
    ink: paint("#2a1a1f"),
  };
  const parts: THREE.Group[] = [];
  const size = [...PLINTH];
  return {
    paints,
    parts,
    size,
    plinth: (width: number, depth: number) => size.splice(0, 2, width, depth),
    /** Starts a new part. Parts arrive one after another, in the order they are made. */
    part: (x = 0, y = 0, z = 0) => {
      const group = new THREE.Group();
      group.position.set(x, y, z);
      root.add(group);
      parts.push(group);
      return group;
    },
    add: (parent: THREE.Object3D, geometry: THREE.BufferGeometry, tone: keyof typeof paints, at: At = [0, 0, 0]) => {
      const mesh = addMesh(keep(geometry), paints[tone], parent);
      mesh.position.set(...at);
      return mesh;
    },
  };
}

type Tools = ReturnType<typeof toolsFor>;
/** Builds a scene, and may return what it does while it rests. */
type Build = (tools: Tools) => ((seconds: number) => void) | void;

const college: Build = ({ part, add }) => {
  const steps = part();
  add(steps, slab(3.05, 2.55, 0.17, 0.2), "white");
  add(steps, slab(2.8, 2.3, 0.17, 0.18), "white", [0, 0.17, 0]);

  const hall = part(0, 0.34, 0);
  add(hall, slab(1.95, 1.45, 1.28, 0.08), "main");
  add(hall, panel(0.46, 0.86, 0.06, 0.1), "deep", [0, 0, 0.74]);

  const columns = part(0, 0.34, 0);
  const places = [-1.14, -0.4, 0.4, 1.14].map((x) => [x, 0.92]);
  for (const x of [-1.14, 1.14]) places.push([x, 0.3], [x, -0.32], [x, -0.92]);
  const [shaft, block] = [post(0.125, 1.28), slab(0.37, 0.37, 0.09, 0.07)];
  for (const [x, z] of places) {
    add(columns, shaft, "white", [x, 0, z]);
    add(columns, block, "white", [x, 0, z]);
    add(columns, block, "white", [x, 1.19, z]);
  }

  const roof = part(0, 1.62, 0);
  add(roof, slab(2.8, 2.3, 0.2, 0.12), "white");
  add(roof, gable(2.8, 0.74, 2.24), "pale", [0, 0.2, 0]);
  add(roof, post(0.16, 0.07).rotateX(Math.PI / 2), "main", [0, 0.44, 1.1]);
};

const company: Build = ({ part, add }) => {
  const tower = (x: number, z: number, w: number, h: number, tone: "main" | "white" | "light", panes: "pale" | "cream" | "main", rows: number) => {
    const group = part(x, 0, z);
    add(group, slab(w, w, h, 0.17), tone);
    add(group, slab(w * 0.62, w * 0.62, 0.1, 0.1), tone, [0, h, 0]);
    const pane = panel(w * 0.2, 0.16, 0.03, 0.035);
    const pitch = (h - 0.34) / rows;
    for (let row = 0; row < rows; row++) {
      for (const column of [-1, 0, 1]) {
        const y = 0.22 + row * pitch;
        add(group, pane, panes, [column * w * 0.27, y, w / 2 + 0.008]);
        add(group, pane, panes, [w / 2 + 0.008, y, column * w * 0.27]).rotation.y = Math.PI / 2;
      }
    }
  };
  tower(0.5, -0.62, 1.08, 2.85, "main", "pale", 8);
  tower(-0.78, -0.35, 0.98, 1.8, "white", "main", 5);
  tower(0.62, 0.78, 0.94, 1.12, "light", "cream", 3);

  const tree = (x: number, z: number, size: number) => {
    const group = part(x, 0, z);
    add(group, post(0.045, 0.3), "ink");
    add(group, ball(0.24 * size), "main", [0, 0.28 + 0.2 * size, 0]);
  };
  tree(-0.5, 0.95, 1);
  tree(-1.05, 0.72, 0.72);
};

const steps: Build = ({ part, add }) => {
  const tones = ["white", "pale", "light", "light", "main"] as const;
  tones.forEach((tone, i) => add(part(-1.16 + i * 0.58, 0, 0), slab(0.57, 1.75, 0.42 * (i + 1), 0.1), tone));
  const flag = part(1.16, 2.1, -0.1);
  add(flag, post(0.16, 0.06), "white");
  add(flag, post(0.03, 1), "white");
  add(flag, ball(0.05), "white", [0, 1.02, 0]);
  const cloth = new THREE.Shape();
  cloth.moveTo(0, 0).lineTo(0.68, 0).lineTo(0.53, 0.2).lineTo(0.68, 0.4).lineTo(0, 0.4).closePath();
  const banner = add(flag, extrude(cloth, 0.05, 0.015), "main", [0.03, 0.55, 0]);
  return (t) => {
    banner.rotation.y = 0.12 + Math.sin(t * 1.3) * 0.1;
  };
};

const briefcase: Build = ({ part, add }) => {
  const body = part();
  add(body, panel(2.7, 1.75, 0.86, 0.3, 0.08), "main");
  add(body, panel(2.74, 0.94, 0.9, 0.3, 0.08), "light", [0, 0.84, 0]);
  const handle = part(0, 1.76, 0);
  add(handle, tube([[-0.44, -0.05, 0], [-0.43, 0.24, 0], [-0.3, 0.34, 0], [0.3, 0.34, 0], [0.43, 0.24, 0], [0.44, -0.05, 0]], 0.066), "deep");
  const clasp = part(0, 0.66, 0.46);
  add(clasp, panel(0.42, 0.4, 0.1, 0.1), "white");
  add(clasp, post(0.06, 0.05).rotateX(Math.PI / 2), "deep", [0, 0.2, 0.06]);

  // An offer: a tick on a white disc
  const badge = part(1.12, 1.5, 0.72);
  add(badge, post(0.38, 0.12).rotateX(Math.PI / 2), "white");
  add(badge, tube([[-0.15, 0.01, 0], [-0.05, -0.1, 0], [0.16, 0.13, 0]], 0.04), "main", [0, 0, 0.14]);
  return (t) => {
    badge.position.y = 1.5 + Math.sin(t * 1.2) * 0.045;
  };
};

const servers: Build = ({ part, add, paints }) => {
  const lamps: THREE.MeshPhysicalMaterial[] = [];
  const units = [0, 1, 2].map((i) => {
    const top = i === 2;
    const unit = part(0, 0.06 + i * 0.78, 0);
    add(unit, slab(2.55, 2.05, 0.58, 0.28, 0.07), top ? "main" : "white");
    const lampPaint = (top ? paints.white : paints.main).clone();
    lamps.push(lampPaint);
    for (const n of [0, 1, 2]) add(unit, ball(0.055), "white", [-0.86 + n * 0.2, 0.29, 1.01]).material = lampPaint;
    for (const n of [0, 1, 2, 3, 4]) add(unit, panel(0.07, 0.26, 0.04, 0.035), top ? "light" : "pale", [0.3 + n * 0.15, 0.16, 1.02]);
    add(unit, panel(1.1, 0.09, 0.04, 0.04), top ? "light" : "pale", [1.27, 0.245, 0]).rotation.y = Math.PI / 2;
    if (!top) for (const x of [-0.95, 0.95]) for (const z of [-0.7, 0.7]) add(unit, post(0.07, 0.24), "ink", [x, 0.56, z]);
    return unit;
  });
  return (t) => {
    units.forEach((unit, i) => {
      unit.position.y = 0.06 + i * (0.78 + 0.012 * Math.sin(t * 1.1));
    });
    lamps.forEach((lamp, i) => {
      lamp.emissiveIntensity = 0.15 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.2 - i * 1.1));
    });
  };
};

const phone: Build = ({ part, add, plinth }) => {
  plinth(3, 2.5);
  const body = part(-0.1, 0, 0);
  add(body, panel(1.72, 3.2, 0.24, 0.34, 0.06), "deep");
  add(body, panel(1.54, 3.02, 0.03, 0.26), "white", [0, 0.09, 0.125]);
  add(body, panel(0.42, 0.1, 0.03, 0.05), "ink", [0, 2.89, 0.14]);
  const z = 0.15;
  const screen = part(-0.1, 0, 0);
  add(screen, panel(1.3, 0.92, 0.1, 0.14), "main", [0, 1.84, z]);
  add(screen, panel(0.62, 0.09, 0.04, 0.045), "white", [-0.2, 2.34, z + 0.06]);
  add(screen, panel(0.4, 0.07, 0.04, 0.035), "pale", [-0.31, 2.17, z + 0.06]);
  for (const [x, y] of [[-0.34, 1.02], [0.34, 1.02]]) add(screen, panel(0.61, 0.68, 0.08, 0.12), "pale", [x, y, z]);
  add(screen, ball(0.13), "light", [-0.34, 1.42, z + 0.07]);
  add(screen, ball(0.13), "main", [0.34, 1.42, z + 0.07]);
  for (const x of [-0.34, 0.34]) add(screen, panel(0.34, 0.07, 0.04, 0.035), "white", [x, 1.14, z + 0.05]);
  const button = part(-0.1, 0.36, z);
  add(button, panel(1.3, 0.38, 0.12, 0.19), "ink");
  add(button, panel(0.5, 0.08, 0.04, 0.04), "white", [0, 0.15, 0.06]);

  // A message that has just arrived
  const note = part(0.62, 2.3, 0.62);
  add(note, panel(1.36, 0.56, 0.12, 0.18), "white");
  add(note, post(0.15, 0.06).rotateX(Math.PI / 2), "main", [-0.42, 0.28, 0.07]);
  add(note, panel(0.62, 0.08, 0.04, 0.04), "ink", [0.12, 0.32, 0.06]);
  add(note, panel(0.42, 0.07, 0.04, 0.035), "pale", [0.02, 0.17, 0.06]);
  return (t) => {
    note.position.y = 2.3 + Math.sin(t * 1.15) * 0.05;
  };
};

const browser: Build = ({ part, add }) => {
  const frame = part();
  add(frame, panel(3.5, 2.5, 0.2, 0.24, 0.055), "white");
  add(frame, panel(3.3, 0.34, 0.05, 0.13), "ink", [0, 2.05, 0.11]);
  (["main", "light", "white"] as const).forEach((tone, i) => add(frame, ball(0.055), tone, [-1.44 + i * 0.18, 2.22, 0.14]));
  add(frame, panel(1.5, 0.15, 0.03, 0.075), "white", [0.1, 2.145, 0.135]);
  const z = 0.11;
  const words = part(-0.92, 0, 0);
  add(words, panel(1.28, 0.15, 0.06, 0.07), "ink", [0, 1.62, z]);
  add(words, panel(0.96, 0.15, 0.06, 0.07), "ink", [-0.16, 1.38, z]);
  add(words, panel(0.66, 0.26, 0.09, 0.13), "main", [-0.31, 0.98, z]);
  const picture = part(0.82, 0.96, z);
  add(picture, panel(1.5, 0.86, 0.11, 0.13), "main");
  add(picture, post(0.14, 0.05).rotateX(Math.PI / 2), "white", [-0.42, 0.56, 0.07]);
  add(picture, gable(0.92, 0.46, 0.06), "pale", [0.2, 0.06, 0.06]);
  for (const x of [-1.06, 0, 1.06]) {
    const card = part(x, 0.2, z);
    add(card, panel(0.94, 0.6, 0.08, 0.11), "pale");
    add(card, panel(0.46, 0.08, 0.04, 0.04), "main", [-0.13, 0.36, 0.04]);
    add(card, panel(0.62, 0.06, 0.04, 0.03), "white", [-0.05, 0.19, 0.04]);
  }
  const arrow = new THREE.Shape();
  arrow.moveTo(0, 0).lineTo(0, -0.74).lineTo(0.19, -0.57).lineTo(0.31, -0.84).lineTo(0.45, -0.78).lineTo(0.33, -0.51).lineTo(0.57, -0.49).closePath();
  const pointer = part(-1.02, 1.06, 0.62);
  add(pointer, extrude(arrow, 0.12, 0.03), "ink");
  return (t) => {
    pointer.position.x = -1.02 + Math.sin(t * 0.8) * 0.07;
    pointer.position.y = 1.06 + Math.cos(t * 0.8) * 0.05;
  };
};

const factory: Build = ({ part, add, paints }) => {
  const hall = part(0.1, 0, 0.1);
  add(hall, slab(2.7, 1.7, 1.05, 0.12), "white");
  for (const x of [-0.92, -0.3, 0.32]) add(hall, panel(0.42, 0.36, 0.04, 0.07), "light", [x, 0.42, 0.85]);
  add(hall, panel(0.52, 0.72, 0.05, 0.09), "deep", [0.94, 0, 0.85]);
  for (const z of [-0.45, 0.1]) add(hall, panel(0.38, 0.36, 0.04, 0.07), "light", [1.35, 0.42, z]).rotation.y = Math.PI / 2;
  const roof = part(0.1, 1.05, 0.1);
  for (const i of [-1, 0, 1]) add(roof, gable(0.9, 0.56, 1.66, -0.96), "main", [i * 0.9, 0, 0]);

  const chimneys = [
    { x: -0.72, h: 2.75 },
    { x: -0.06, h: 2.3 },
  ].map(({ x, h }) => {
    const chimney = part(x, 0, -1.1);
    add(chimney, post(0.24, h), "main");
    add(chimney, post(0.25, 0.2), "white", [0, h - 0.42, 0]);
    add(chimney, post(0.28, 0.1), "deep", [0, h - 0.06, 0]);
    return { x, h };
  });

  // Steam rises from each chimney and thins out
  const steam = part(0, 0, -1.1);
  const puffs = Array.from({ length: 6 }, (_, i) => {
    const puff = add(steam, ball(0.19), "white");
    const material = paints.white.clone();
    material.transparent = true;
    puff.material = material;
    puff.castShadow = false;
    return { puff, material, from: chimneys[i % 2], offset: i / 6 };
  });
  return (t) => {
    for (const { puff, material, from, offset } of puffs) {
      const life = (t * 0.14 + offset) % 1;
      puff.position.set(from.x + life * 0.3, from.h + 0.1 + life * 0.75, 0);
      puff.scale.setScalar(0.45 + life * 0.85);
      material.opacity = smooth(clamp(life * 5)) * (1 - smooth(life)) * 0.95;
    }
  };
};

const letter: Build = ({ part, add, plinth }) => {
  plinth(3.6, 2.5);
  const envelope = part(0, 0.1, 0);
  add(envelope, panel(2.9, 1.9, 0.3, 0.2, 0.06), "white");
  const flap = new THREE.Shape();
  flap.moveTo(-1.36, 0.95).lineTo(1.36, 0.95).lineTo(0.12, -0.12).quadraticCurveTo(0, -0.22, -0.12, -0.12).closePath();
  add(envelope, extrude(flap, 0.1, 0.03), "light", [0, 0.9, 0.17]);
  add(envelope, post(0.24, 0.08).rotateX(Math.PI / 2), "main", [0, 0.86, 0.2]);
  return (t) => {
    envelope.position.y = 0.14 + Math.sin(t * 1.1) * 0.05;
  };
};

const scenes: Record<Scene, Build> = { college, company, steps, briefcase, servers, phone, browser, factory, letter };

/** Seconds between one part arriving and the next, and how long each takes. */
const STEP = 0.11;
const ARRIVE = 0.95;

/** Draws a scene into `stage` in `color`. With `poster`, it is drawn finished and still. Returns a clean-up function. */
export function mountObject(stage: HTMLElement, name: Scene, color: string, poster = false) {
  const view: View = { fov: 13, width: 5, height: 5, centre: 1, yaw: 0.56, pitch: 0.4 };
  const three = createStage(stage, view);
  const { scene, camera, renderer, pointer, keep, addMesh, addGround, paint } = three;
  const still = three.still || poster;

  const root = new THREE.Group();
  scene.add(root);
  const tools = toolsFor(three, root, color);
  const plinth = tools.part(0, -0.26, 0);
  const rest = scenes[name](tools);
  rest?.(0);
  const [width, depth] = tools.size;
  addMesh(keep(slab(width, depth, 0.26, 0.62, 0.06)), paint("#fff3e8"), plinth);
  addGround(width - 0.2, depth - 0.2, -0.27, 0.5);

  frame(view, root);

  const homes = tools.parts.map((part) => ({ part, y: part.position.y }));
  const settled = ARRIVE + STEP * homes.length;
  const turn = { x: 0, y: 0 };

  const wait = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--intro")) || 0;
  return three.run((seconds) => {
    const t = still ? settled : seconds;
    homes.forEach(({ part, y }, i) => {
      const progress = clamp((t - i * STEP) / ARRIVE);
      part.visible = progress > 0;
      // The plinth comes up from below; everything else comes down onto it.
      part.position.y = i === 0 ? y - 0.7 * (1 - outQuint(progress)) : y + 0.95 * (1 - outQuint(progress));
      part.scale.setScalar(Math.max(0.001, i === 0 ? 0.9 + 0.1 * outQuint(progress) : 0.72 + 0.28 * outBack(progress)));
    });
    // Resting movement fades in once everything has landed.
    if (!still && t > settled) rest?.(t - settled);

    renderer.domElement.style.opacity = String(smooth(clamp(t / 0.45)));
    if (!still) {
      turn.x += (pointer.x - turn.x) * 0.045;
      turn.y += (pointer.y - turn.y) * 0.045;
      root.rotation.y = -0.5 * (1 - outQuint(clamp(t / 1.8))) + Math.sin(t * 0.45) * 0.045 + turn.x * 0.14;
      root.rotation.x = turn.y * 0.025;
    }
    renderer.render(scene, camera);
  }, wait * 0.6);
}
