import * as THREE from "three";
import { ball, mix, panel, slab, tube } from "./shapes";
import { canvasTexture, clamp, createStage, outBack, outQuint, smooth, type View } from "./stage3d";

/** The home page's object: three pillars rise from a stepped base, each holding what its step is about. */

/** Camera direction: how far round and how far up it sits. */
const YAW = 0.62;
const PITCH = 0.44;
const TIER = 0.44;
const tiers = [
  { size: 3.1, front: "Skill workshops", side: "Internships" },
  { size: 3.42, front: "Mock interviews", side: "Certifications" },
  { size: 3.74, front: "Career counselling", side: "Alumni support" },
];

/** From front left to back right, each one taller. */
const pillars = [
  { x: -0.94, z: 0.94, height: 0.62 },
  { x: 0, z: 0, height: 1.4 },
  { x: 0.94, z: -0.94, height: 2.18 },
];
const PILLAR = 0.88;
const CAP = 0.13;

/** On the 404 page the middle one is short, as if something were missing. */
const digitHeights = [1.5, 0.95, 2.1];

// Timings in seconds.
const RISE = 1.25;
const LAND = 0.9;
const pillarStart = (i: number) => 0.55 + i * 0.28;
const itemStart = (i: number) => pillarStart(i) + 0.72;
const noteStart = (i: number) => itemStart(i) + 0.45;

type Add = (geometry: THREE.BufferGeometry, material: THREE.Material, at?: [x: number, y: number, z: number]) => THREE.Mesh;
type Paint = (color: string | THREE.Color, glow?: number) => THREE.Material;
type Belonging = (add: Add, paint: Paint, colors: string[], group: THREE.Group) => void;

const books: Belonging = (add, paint, colors) => {
  const white = paint("#fffdfb");
  const book = (cover: THREE.Material, y: number, w: number, turn: number) => {
    for (const mesh of [
      add(slab(w, 0.54, 0.045, 0.05), cover, [0, y, 0]),
      add(slab(w - 0.05, 0.49, 0.12, 0.03), white, [0.01, y + 0.04, 0]),
      add(slab(w, 0.54, 0.045, 0.05), cover, [0, y + 0.155, 0]),
      add(slab(0.06, 0.54, 0.2, 0.03), cover, [-w / 2 + 0.03, y, 0]),
    ])
      mesh.applyMatrix4(new THREE.Matrix4().makeRotationY(turn));
  };
  book(paint(colors[1], 0.08), 0, 0.74, 0.14);
  book(paint(mix(colors[0], -0.18), 0.1), 0.2, 0.68, -0.16);
  add(ball(0.125), paint("#dd4527", 0.1), [0.04, 0.51, 0]).scale.y = 0.92;
  add(tube([[0.04, 0.6, 0], [0.05, 0.66, 0], [0.085, 0.7, 0]], 0.012), paint("#2a1a1f"));
};

const laptop: Belonging = (add, paint, colors, group) => {
  const white = paint("#fffdfb");
  const keys = paint("#fff6ed");
  add(slab(0.86, 0.58, 0.05, 0.08), white);
  add(slab(0.7, 0.28, 0.012, 0.03), keys, [0, 0.046, -0.08]);
  add(slab(0.24, 0.13, 0.012, 0.03), keys, [0, 0.046, 0.18]);

  const lid = new THREE.Group();
  lid.position.set(0, 0.04, -0.27);
  lid.rotation.x = -0.24;
  group.add(lid);
  lid.add(add(panel(0.86, 0.58, 0.045, 0.07), white));
  lid.add(add(panel(0.78, 0.5, 0.012, 0.045), paint("#2a1a1f"), [0, 0.04, 0.022]));
  // Lines of code
  const [blue, orange, green] = colors.map((color) => paint(mix(color, 0.22), 0.5));
  const line = (w: number, x: number, y: number, color: THREE.Material) =>
    lid.add(add(panel(w, 0.034, 0.014, 0.016), color, [x + w / 2 - 0.32, y, 0.032]));
  line(0.2, 0, 0.44, orange);
  line(0.26, 0.24, 0.44, white);
  line(0.3, 0.07, 0.36, green);
  line(0.16, 0.07, 0.28, blue);
  line(0.24, 0.27, 0.28, white);
  line(0.34, 0.07, 0.2, green);
  line(0.18, 0, 0.12, orange);
};

const briefcase: Belonging = (add, paint, colors) => {
  const ink = paint("#2a1a1f");
  add(panel(0.86, 0.58, 0.32, 0.11, 0.035), paint("#3a2429"));
  add(panel(0.875, 0.31, 0.335, 0.11, 0.035), ink, [0, 0.28, 0]);
  add(panel(0.15, 0.14, 0.04, 0.035), paint(mix(colors[1], 0.15), 0.1), [0, 0.22, 0.17]);
  add(tube([[-0.15, 0.56, 0], [-0.145, 0.67, 0], [-0.1, 0.7, 0], [0.1, 0.7, 0], [0.145, 0.67, 0], [0.15, 0.56, 0]], 0.025), ink);
};

/** What each step is about: books to learn from, a laptop to practise on, a briefcase for the job. */
export const belongings = [books, laptop, briefcase];

/**
 * Draws the object into `stage`, with one of `colors` for each pillar, and places `notes` above them.
 * With `digits`, each pillar carries one on its front instead of an item. Returns a clean-up function.
 */
export function mountTower(stage: HTMLElement, notes: HTMLElement[], colors: string[], digits?: string) {
  const view: View = digits
    ? { fov: 12, width: 5.5, height: 5.3, centre: 0.06, yaw: YAW, pitch: PITCH }
    : { fov: 12, width: 5.5, height: 6.6, centre: 0.66, yaw: YAW, pitch: PITCH };
  const three = createStage(stage, view);
  const { scene, camera, renderer, still, pointer, keep, paint, addMesh, addGround } = three;
  const font = getComputedStyle(document.body).fontFamily;
  renderer.localClippingEnabled = true;

  const tower = new THREE.Group();
  scene.add(tower);

  /** Writing on a flat face, `w` by `h`, facing forwards. */
  const write = (parent: THREE.Object3D, w: number, h: number, draw: (c: CanvasRenderingContext2D, width: number, height: number) => void) => {
    const scale = 260;
    const map = keep(
      canvasTexture(w * scale, h * scale, (c) => {
        c.textBaseline = "middle";
        draw(c, w * scale, h * scale);
      }),
    );
    const text = new THREE.Mesh(keep(new THREE.PlaneGeometry(w, h)), keep(new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false })));
    parent.add(text);
    return text;
  };

  // The base, top tier first
  const stone = paint("#fff6ed");
  const layers = tiers.map(({ size, front, side }, i) => {
    const layer = new THREE.Group();
    addMesh(keep(slab(size, size, TIER - 0.015, 0.52, 0.055)), stone, layer);
    if (!digits) {
      for (const [label, turn] of [[front, 0], [side, Math.PI / 2]] as const) {
        const face = new THREE.Group();
        face.rotation.y = turn;
        const text = write(face, size - 1, TIER, (c, width, height) => {
          c.fillStyle = "#4a3236";
          c.font = `600 46px ${font}`;
          c.fillText(label, 4, height / 2 + 3);
        });
        text.position.set(0, TIER / 2, size / 2 + 0.003);
        layer.add(face);
      }
    }
    tower.add(layer);
    return { layer, y: -(i + 1) * TIER };
  });
  addGround(3.6, 3.6, -tiers.length * TIER - 0.01, 0.35, 0.46);

  // The pillars come up through the base, so whatever is below its surface is cut away.
  const surface = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const shafts = pillars.map(({ x, z, height: usual }, i) => {
    const height = digits ? digitHeights[i] : usual;
    const body = paint(colors[i], 0.08);
    const cap = paint(mix(colors[i], 0.3), 0.06);
    body.clippingPlanes = cap.clippingPlanes = [surface];
    body.clipShadows = cap.clipShadows = true;

    const pillar = new THREE.Group();
    addMesh(keep(slab(PILLAR, PILLAR, height - CAP - 0.02, 0.2, 0.04)), body, pillar);
    addMesh(keep(slab(PILLAR + 0.1, PILLAR + 0.1, CAP, 0.24, 0.04)), cap, pillar).position.y = height - CAP;
    if (digits) {
      const digit = write(pillar, 0.7, 0.7, (c, width, side) => {
        c.fillStyle = "#fff";
        c.textAlign = "center";
        c.font = `600 150px ${font}`;
        c.fillText(digits[i], width / 2, side / 2 + 8);
      });
      digit.position.set(0, height - CAP - 0.42, PILLAR / 2 + 0.003);
      digit.material.clippingPlanes = [surface];
    }
    pillar.position.set(x, 0, z);
    tower.add(pillar);

    // A shallow tinted seat around its foot
    const seat = addMesh(keep(slab(PILLAR + 0.26, PILLAR + 0.26, 0.035, 0.3, 0.01)), paint(mix(colors[i], 0.68), 0.03), tower);
    seat.position.set(x, 0, z);
    return { pillar, seat, height };
  });

  const items = digits
    ? []
    : belongings.map((build, i) => {
        const group = new THREE.Group();
        build(
          (geometry, material, at = [0, 0, 0]) => {
            const mesh = addMesh(keep(geometry), material, group);
            mesh.position.set(...at);
            return mesh;
          },
          paint,
          colors,
          group,
        );
        group.position.set(pillars[i].x, 0, pillars[i].z);
        tower.add(group);
        return group;
      });
  const itemTurn = [0.5, 0.42, 0.46];

  const point = new THREE.Vector3();
  const turn = { x: 0 };

  const draw = (seconds: number) => {
    const t = still ? 30 : seconds;
    renderer.domElement.style.opacity = String(smooth(clamp(t / 0.5)));

    layers.forEach(({ layer, y }, i) => {
      const local = outQuint(clamp((t - (tiers.length - 1 - i) * 0.1) / 1.1));
      layer.position.y = y - 1.1 * (1 - local);
    });
    const topDrop = layers[0].layer.position.y + TIER;
    surface.constant = -topDrop;

    shafts.forEach(({ pillar, seat, height }, i) => {
      const up = outBack(clamp((t - pillarStart(i)) / RISE));
      pillar.position.y = topDrop - (height + 0.05) * (1 - up);
      pillar.visible = t > pillarStart(i);
      seat.position.y = topDrop - 0.004;
      const seated = outQuint(clamp((t - pillarStart(i) + 0.35) / 0.7));
      seat.visible = seated > 0;
      seat.scale.set(Math.max(0.001, seated), 1, Math.max(0.001, seated));
    });

    items.forEach((group, i) => {
      const down = clamp((t - itemStart(i)) / LAND);
      group.visible = down > 0;
      group.scale.setScalar(Math.max(0.001, 0.5 + 0.5 * outBack(down)));
      // Each one hovers just clear of its pillar.
      const hover = still ? 0 : Math.sin(t * 1.05 + i * 1.7) * 0.028 * smooth(clamp((t - 2.6) / 1.5));
      group.position.y = shafts[i].pillar.position.y + shafts[i].height + 0.075 + hover + 0.9 * (1 - outQuint(down));
      group.rotation.y = itemTurn[i] + 1.1 * (1 - outQuint(down)) + (still ? 0 : Math.sin(t * 0.55 + i) * 0.1);
    });

    if (!still) turn.x += (pointer.x - turn.x) * 0.045;
    tower.rotation.y = still ? 0 : -0.45 * (1 - outQuint(clamp(t / 2))) + Math.sin(t * 0.42) * 0.04 + turn.x * 0.13;

    renderer.render(scene, camera);

    notes.forEach((note, i) => {
      const shown = still ? 1 : smooth(clamp((t - noteStart(i)) / 0.45));
      note.style.opacity = String(shown);
      if (!shown) return;
      const { x, z } = pillars[i];
      point.set(x, shafts[i].height + 1.02, z);
      tower.localToWorld(point).project(camera);
      const width = note.offsetWidth;
      const centre = ((point.x + 1) / 2) * stage.clientWidth;
      // The first two hang to the left, clear of the taller pillar beside them.
      const overhang = 0.5 * Math.min(stage.clientHeight / view.height, stage.clientWidth / view.width);
      const ideal = i < 2 ? centre - Math.max(width / 2, width - overhang) : centre - width / 2;
      const left = Math.min(stage.clientWidth - width - 12, Math.max(12, ideal));
      const top = ((1 - point.y) / 2) * stage.clientHeight - note.offsetHeight + (1 - shown) * 10;
      note.style.transform = `translate(${left}px, ${top}px)`;
    });
  };

  // Wait for the page loader to lift on first load.
  const wait = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--intro")) || 0;
  return three.run(draw, wait * 0.6);
}
