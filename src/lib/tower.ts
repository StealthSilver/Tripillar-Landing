import * as THREE from "three";
import { canvasTexture, clamp, createStage, GAP, inOut, outQuint, smooth } from "./stage3d";

/** Height of one layer of bricks; the plan is a 3 x 3 grid of unit cells. */
const LAYER = 0.62;
/** Camera direction: how far round and how far up it sits. */
const YAW = 0.6;
const PITCH = 0.56;
/** What the camera frames: the whole tower, with room for the last note above and the shadow below. */
const VIEW = { fov: 12, width: 4.7, height: 6, centre: -0.65 };

type Brick = { x: number; z: number; w: number; d: number; label?: string };

/** The base, top layer first. x, z is the back left corner of each brick. */
const base: Brick[][] = [
  [
    { x: 0, z: 2, w: 2, d: 1, label: "Skill workshops" },
    { x: 2, z: 0, w: 1, d: 3 },
    { x: 0, z: 0, w: 2, d: 2 },
  ],
  [
    { x: 0, z: 2, w: 1.5, d: 1, label: "Mock interviews" },
    { x: 1.5, z: 2, w: 1.5, d: 1, label: "Internships" },
    { x: 0, z: 0, w: 3, d: 2 },
  ],
  [
    { x: 0, z: 2, w: 2, d: 1, label: "Career counselling" },
    { x: 2, z: 0, w: 1, d: 3 },
    { x: 0, z: 0, w: 2, d: 2 },
  ],
  [
    { x: 0, z: 2, w: 1.5, d: 1, label: "Certifications" },
    { x: 1.5, z: 2, w: 1.5, d: 1, label: "Alumni support" },
    { x: 0, z: 0, w: 3, d: 2 },
  ],
];

/** Three pillars across the tower, left to right, one block taller each time. */
const steps = [
  { x: 0, z: 2, blocks: 1 },
  { x: 1, z: 1, blocks: 2 },
  { x: 2, z: 0, blocks: 3 },
];

/** On the 404 page the middle one is short, as if something were missing. */
const digitBlocks = [2, 1, 3];

// Timings in seconds.
const INTRO = 1.1;
const FALL = 0.85;
const HOLD = 4.2;
const SINK = 0.9;

/**
 * Draws the tower into `stage`, with one of `colors` for each pillar, and places `notes` beside them.
 * With `digits`, each pillar carries one on its top block. Returns a clean-up function.
 */
export function mountTower(stage: HTMLElement, notes: HTMLElement[], colors: string[], digits?: string) {
  const pillars = digits ? steps.map((step, i) => ({ ...step, blocks: digitBlocks[i] })) : steps;
  const three = createStage(stage, { ...VIEW, yaw: YAW, pitch: PITCH });
  const { scene, camera, renderer, still, pointer, keep, paint, blockGeometry, addMesh } = three;
  const font = getComputedStyle(document.body).fontFamily;

  const tower = new THREE.Group();
  scene.add(tower);

  /** Puts writing on the front of a block `w` wide and `d` deep. */
  const write = (block: THREE.Object3D, w: number, d: number, draw: (c: CanvasRenderingContext2D, height: number) => void) => {
    const scale = 200;
    const map = keep(
      canvasTexture(w * scale, LAYER * scale, (c) => {
        c.textBaseline = "middle";
        draw(c, LAYER * scale);
      }),
    );
    const material = keep(new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false }));
    const text = new THREE.Mesh(keep(new THREE.PlaneGeometry(w, LAYER)), material);
    text.position.z = d / 2 + 0.004;
    block.add(text);
  };

  // The base
  const baseMaterial = paint("#fffaf5");
  baseMaterial.transparent = false;
  const layers = base.map((bricks, level) => {
    const layer = new THREE.Group();
    for (const { x, z, w, d, label } of bricks) {
      const brick = addMesh(blockGeometry(w, LAYER, d, 0.045, "#ffe9d8"), baseMaterial, layer);
      brick.position.set(x + w / 2 - 1.5, -(level + 0.5) * LAYER, z + d / 2 - 1.5);
      if (!label || digits) continue;
      write(brick, w, d - GAP, (c, height) => {
        c.fillStyle = "#3d2a2c";
        c.font = `600 34px ${font}`;
        c.fillText(label, 30, height / 2 + 2);
      });
    }
    tower.add(layer);
    return layer;
  });

  // A soft shadow on the ground, so the tower doesn't float
  const groundMap = keep(
    canvasTexture(512, 512, (c) => {
      // Only the blurred shadow lands on the canvas; the shape itself is drawn outside it.
      c.shadowColor = "rgba(122,62,24,.42)";
      c.shadowBlur = 70;
      c.shadowOffsetX = 1024;
      c.fillRect(112 - 1024, 112, 288, 288);
    }),
  );
  const ground = new THREE.Mesh(
    keep(new THREE.PlaneGeometry(5.2, 5.2)),
    keep(new THREE.MeshBasicMaterial({ map: groundMap, transparent: true, depthWrite: false, toneMapped: false })),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -base.length * LAYER;
  scene.add(ground);

  // Dashed outlines where each pillar will stand
  const slotMap = (color: string) =>
    canvasTexture(256, 256, (c) => {
      c.beginPath();
      c.roundRect(16, 16, 224, 224, 20);
      c.fillStyle = `${color}1f`;
      c.fill();
      c.strokeStyle = color;
      c.lineWidth = 7;
      c.setLineDash([22, 18]);
      c.stroke();
    });
  const slotGeometry = keep(new THREE.PlaneGeometry(0.96, 0.96));
  const slots = pillars.map(({ x, z }, i) => {
    const material = keep(new THREE.MeshBasicMaterial({ map: keep(slotMap(colors[i])), transparent: true, depthWrite: false, toneMapped: false }));
    const slot = new THREE.Mesh(slotGeometry, material);
    slot.rotation.x = -Math.PI / 2;
    slot.position.set(x - 1, 0.006, z - 1);
    tower.add(slot);
    return { slot, material };
  });

  // Pillar blocks. Each one has its own landing time.
  const pieces: { object: THREE.Object3D; material: THREE.Material; y: number; start: number }[] = [];
  const pillarStart: number[] = [];
  const pillarGeometry = blockGeometry(0.94, LAYER, 0.94, 0.06, "#d8d2d6");
  let clock = 0.7;
  pillars.forEach(({ x, z, blocks }, pillar) => {
    pillarStart.push(clock);
    for (let i = 0; i < blocks; i++) {
      const material = paint(colors[pillar], 0.22);
      const object = addMesh(pillarGeometry, material, tower);
      object.position.set(x - 1, 0, z - 1);
      if (digits && i === blocks - 1) {
        write(object, 0.94, 0.94 - GAP, (c, height) => {
          c.fillStyle = "#fff";
          c.textAlign = "center";
          c.font = `600 108px ${font}`;
          c.fillText(digits[pillar], 94, height / 2 + 8);
        });
      }
      pieces.push({ object, material, y: (i + 0.5) * LAYER, start: clock });
      clock += 0.42;
    }
    clock += 0.75;
  });

  const built = clock - 0.75 - 0.42 + FALL;
  const cycle = built + HOLD + SINK;
  const depth = 3 * LAYER + 0.1;

  const point = new THREE.Vector3();
  const turn = { x: 0, y: 0 };

  const draw = (seconds: number) => {
    const intro = still ? 1 : clamp(seconds / INTRO);
    layers.forEach((layer, i) => {
      const local = outQuint(clamp(intro * 1.45 - (layers.length - 1 - i) * 0.15));
      layer.position.y = 1.4 * (1 - local);
    });
    renderer.domElement.style.opacity = String(smooth(clamp(intro * 2.5)));

    const t = still ? built + 1 : Math.max(0, seconds - INTRO) % cycle;
    const sink = inOut(clamp((t - built - HOLD) / SINK));
    let press = 0;

    for (const { object, material, y, start } of pieces) {
      const fall = clamp((t - start) / FALL);
      const landed = outQuint(fall);
      object.position.y = y + 1.4 * (1 - landed) - depth * sink;
      // Once a piece has sunk fully into the base, hide it so it can't show underneath.
      object.visible = fall > 0 && object.position.y > -LAYER / 2;
      material.opacity = smooth(clamp(fall * 3));
      // The tower dips a little as each piece arrives.
      const since = t - start - FALL * 0.45;
      if (since > 0) press += 0.05 * Math.exp(-since * 6) * Math.sin(since * 13);
    }

    slots.forEach(({ slot, material }, i) => {
      const from = pillarStart[i] - 0.65;
      material.opacity = intro * smooth(clamp((t - from) / 0.35)) * (1 - clamp((t - pillarStart[i] - 0.5) / 0.3));
      slot.visible = !still && material.opacity > 0;
    });

    if (!still) {
      turn.x += (pointer.x - turn.x) * 0.05;
      turn.y += (pointer.y - turn.y) * 0.05;
    }
    tower.position.y = still ? 0 : -press;
    tower.rotation.y = still ? 0 : Math.sin(seconds * 0.5) * 0.035 + turn.x * 0.12;
    tower.rotation.x = turn.y * 0.03;

    renderer.render(scene, camera);

    notes.forEach((note, i) => {
      const { x, z, blocks } = pillars[i];
      const from = pillarStart[i] + (blocks - 1) * 0.42 + FALL * 0.6;
      // Once shown, a note stays until every pillar has sunk away.
      const gone = clamp((t - (built + HOLD + SINK * 0.75)) / (SINK * 0.25));
      const shown = still ? 1 : smooth(clamp((t - from) / 0.3)) * (1 - smooth(gone));
      note.style.opacity = String(shown);
      if (!shown) return;
      point.set(x - 1, blocks * LAYER + 0.4, z - 1);
      tower.localToWorld(point).project(camera);
      const width = note.offsetWidth;
      const centre = ((point.x + 1) / 2) * stage.clientWidth;
      // The first two hang to the left, clear of the taller pillar beside them.
      const overhang = 0.5 * Math.min(stage.clientHeight / VIEW.height, stage.clientWidth / VIEW.width);
      const ideal = i < 2 ? centre - Math.max(width / 2, width - overhang) : centre - overhang * 0.6;
      const left = Math.min(stage.clientWidth - width - 12, Math.max(12, ideal));
      const top = ((1 - point.y) / 2) * stage.clientHeight - note.offsetHeight + (1 - shown) * 8;
      note.style.transform = `translate(${left}px, ${top}px)`;
    });
  };

  // Wait for the page loader to lift on first load.
  const wait = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--intro")) || 0;
  return three.run(draw, wait * 0.6);
}
