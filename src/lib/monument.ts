import * as THREE from "three";
import { canvasTexture, clamp, createStage, outQuint, smooth } from "./stage3d";

/** Three pillars, in the colours of the three steps, hold up a round roof with the company's name on it. */

const VIEW = { fov: 14, width: 5.9, height: 6.9, centre: 1.85, yaw: 0, pitch: 0.3 };

const STEPS = [
  { radius: 2.55, height: 0.5 },
  { radius: 2.15, height: 0.34 },
];
const FLOOR = STEPS.reduce((sum, step) => sum + step.height, 0);
const COLUMN = { radius: 0.36, height: 2.85, spread: 1.3 };
const ROOF = [
  { radius: 1.95, height: 0.46 },
  { radius: 1.6, height: 0.2 },
];
const WORDS = ["Training", "Internships", "Placement"];

// Timings in seconds.
const DROP = 1;
const columnStart = (i: number) => 0.45 + i * 0.3;
const ROOF_START = 1.55;

/** The outline of a disc with soft edges, ready to be turned on a lathe. */
function outline(radius: number, height: number, soft = 0.05) {
  const points = [new THREE.Vector2(0, 0)];
  const corner = (y: number, from: number) => {
    for (let i = 0; i <= 5; i++) {
      const angle = from + (i / 5) * (Math.PI / 2);
      points.push(new THREE.Vector2(radius - soft + Math.cos(angle) * soft, y + Math.sin(angle) * soft));
    }
  };
  corner(soft, -Math.PI / 2);
  corner(height - soft, 0);
  points.push(new THREE.Vector2(0, height));
  return points;
}

/** A shaft with grooves down its length, slightly narrower at the top. */
function shaft(radius: number, height: number) {
  const grooves = 16;
  const geometry = new THREE.CylinderGeometry(1, 1, height, grooves * 10, 12, true);
  const { position } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)];
    const groove = Math.abs(Math.sin((Math.atan2(z, x) * grooves) / 2));
    const r = radius * (1 - 0.12 * (y / height + 0.5)) * (0.9 + 0.1 * Math.sqrt(1 - (1 - groove) ** 2));
    position.setXYZ(i, x * r, y, z * r);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** Draws the monument into `stage`, with one of `colors` for each pillar. Returns a clean-up function. */
export function mountMonument(stage: HTMLElement, colors: string[]) {
  const three = createStage(stage, VIEW);
  const { scene, camera, renderer, still, pointer, keep, paint, shade, addMesh } = three;
  const font = getComputedStyle(document.body).fontFamily;

  const monument = new THREE.Group();
  scene.add(monument);

  const cream = paint("#fffaf5");
  const tints = colors.map((color) => paint(color, 0.22));
  for (const material of [cream, ...tints]) material.transparent = false;

  const lathe = (points: THREE.Vector2[], foot: string) => shade(new THREE.LatheGeometry(points, 128), foot);

  /** Words running right round the edge of a disc. */
  const inscribe = (disc: THREE.Object3D, radius: number, height: number, words: string[], size: number) => {
    const length = 4096;
    const tall = Math.round((length * height) / (2 * Math.PI * radius));
    const map = keep(
      canvasTexture(length, tall, (c) => {
        c.font = `600 ${size}px ${font}`;
        c.textBaseline = "middle";
        c.textAlign = "center";
        words.forEach((word, i) => {
          c.fillStyle = "#3d2a2c";
          c.fillText(word, ((i + 0.5) / words.length) * length, tall / 2 + 3);
          c.fillStyle = colors[i % colors.length];
          c.beginPath();
          c.arc(((i + 0.02) / words.length) * length, tall / 2, size / 7, 0, 7);
          c.fill();
        });
      }),
    );
    const band = new THREE.Mesh(
      keep(new THREE.CylinderGeometry(radius + 0.006, radius + 0.006, height, 128, 1, true)),
      keep(new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false })),
    );
    band.position.y = height / 2;
    disc.add(band);
  };

  // The plinth. The words go round twice, so there is always one in view.
  const steps = STEPS.map(({ radius, height }) => addMesh(lathe(outline(radius, height - 0.02), "#ffe9d8"), cream, monument));
  inscribe(steps[0], STEPS[0].radius, STEPS[0].height, [...WORDS, ...WORDS], 62);

  // The pillars
  const { radius, height, spread } = COLUMN;
  const foot = lathe(outline(radius * 1.42, 0.17, 0.07), "#ffe4cf");
  const collar = lathe(outline(radius * 1.2, 0.13, 0.06), "#ffe4cf");
  const body = shade(shaft(radius, height - 0.4), "#d8d2d6");
  const columns = tints.map((tint, i) => {
    const column = new THREE.Group();
    const angle = (i / 3) * Math.PI * 2 + Math.PI / 2;
    column.position.set(Math.cos(angle) * spread, FLOOR, Math.sin(angle) * spread);
    addMesh(foot, cream, column);
    addMesh(collar, cream, column).position.y = 0.16;
    addMesh(body, tint, column).position.y = height / 2;
    addMesh(collar, cream, column).position.y = height - 0.3;
    addMesh(foot, cream, column).position.y = height - 0.18;
    monument.add(column);
    return column;
  });

  // The roof
  const roof = new THREE.Group();
  const slabs = ROOF.map(({ radius, height }) => addMesh(lathe(outline(radius, height - 0.02), "#ffe9d8"), cream, roof));
  slabs[1].position.y = ROOF[0].height;
  inscribe(slabs[0], ROOF[0].radius, ROOF[0].height, Array(4).fill("Tripillar"), 84);
  monument.add(roof);

  // A soft shadow on the ground
  const groundMap = keep(
    canvasTexture(512, 512, (c) => {
      const fade = c.createRadialGradient(256, 256, 150, 256, 256, 256);
      fade.addColorStop(0, "rgba(122,62,24,.4)");
      fade.addColorStop(1, "rgba(122,62,24,0)");
      c.fillStyle = fade;
      c.fillRect(0, 0, 512, 512);
    }),
  );
  const ground = new THREE.Mesh(
    keep(new THREE.PlaneGeometry(7, 7)),
    keep(new THREE.MeshBasicMaterial({ map: groundMap, transparent: true, depthWrite: false, toneMapped: false })),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.01;
  scene.add(ground);

  let lean = 0;
  const landed = (seconds: number, start: number) => outQuint(clamp((seconds - start) / DROP));

  return three.run((seconds) => {
    const t = still ? 60 : seconds;
    renderer.domElement.style.opacity = String(smooth(clamp(t / 0.5)));

    let base = 0;
    steps.forEach((step, i) => {
      step.position.y = base - 1.2 * (1 - landed(t, i * 0.12));
      base += STEPS[i].height;
    });
    columns.forEach((column, i) => {
      const down = landed(t, columnStart(i));
      column.visible = t > columnStart(i);
      column.position.y = FLOOR + 2.6 * (1 - down);
      column.scale.setScalar(0.6 + 0.4 * down);
    });
    roof.visible = t > ROOF_START;
    roof.position.y = FLOOR + height + 2.4 * (1 - landed(t, ROOF_START));

    // Turns slowly all the way round, and follows the mouse a little.
    if (!still) lean += (pointer.x - lean) * 0.05;
    monument.rotation.y = (still ? 0 : t * 0.16) + lean * 0.2 + 0.35;

    renderer.render(scene, camera);
  });
}
