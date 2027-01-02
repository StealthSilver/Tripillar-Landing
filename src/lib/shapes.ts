import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

/** The soft-edged shapes the 3D objects are built from. Each stands on y = 0, centred on the other two axes. */

function roundRect(w: number, h: number, r: number) {
  const shape = new THREE.Shape();
  const [x, y] = [w / 2, h / 2];
  const k = Math.min(r, x, y);
  shape.moveTo(-x + k, -y).lineTo(x - k, -y).absarc(x - k, -y + k, k, -Math.PI / 2, 0);
  shape.lineTo(x, y - k).absarc(x - k, y - k, k, 0, Math.PI / 2);
  shape.lineTo(-x + k, y).absarc(-x + k, y - k, k, Math.PI / 2, Math.PI);
  shape.lineTo(-x, -y + k).absarc(-x + k, -y + k, k, Math.PI, Math.PI * 1.5);
  return shape;
}

/** Gives a flat outline thickness and softened edges. */
export function extrude(shape: THREE.Shape, depth: number, edge: number) {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: depth - edge * 2,
    bevelThickness: edge,
    bevelSize: edge,
    bevelOffset: -edge,
    bevelSegments: 5,
    curveSegments: 14,
  });
  return toCreasedNormals(geometry, 0.7).translate(0, 0, edge - depth / 2);
}

const edgeOf = (...sizes: number[]) => Math.min(0.045, ...sizes.map((size) => size * 0.3));

/** Lies flat, seen from above as a rounded rectangle: platforms, pillars, books. */
export const slab = (w: number, d: number, h: number, r = 0.1, edge = edgeOf(w, d, h)) =>
  extrude(roundRect(w, d, r), h, edge).rotateX(-Math.PI / 2).translate(0, h / 2, 0);

/** Stands upright, seen from the front as a rounded rectangle: screens, cards, doors. */
export const panel = (w: number, h: number, d: number, r = 0.08, edge = edgeOf(w, h, d)) =>
  extrude(roundRect(w, h, r), d, edge).translate(0, h / 2, 0);

/** Stands upright, seen from the front as a triangle. `lean` moves its tip sideways, from -1 to 1. */
export function gable(w: number, h: number, d: number, lean = 0) {
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0).lineTo(w / 2, 0).lineTo((lean * w) / 2, h).closePath();
  return extrude(shape, d, edgeOf(h, d));
}

/** A round post or disc with softened edges. */
export function post(radius: number, h: number, edge = edgeOf(radius, h)) {
  const points = [new THREE.Vector2(0, 0)];
  for (const [y, from] of [[edge, -Math.PI / 2], [h - edge, 0]]) {
    for (let i = 0; i <= 5; i++) {
      const angle = from + (i / 5) * (Math.PI / 2);
      points.push(new THREE.Vector2(radius - edge + Math.cos(angle) * edge, y + Math.sin(angle) * edge));
    }
  }
  points.push(new THREE.Vector2(0, h));
  return new THREE.LatheGeometry(points, 48);
}

export const ball = (radius: number) => new THREE.SphereGeometry(radius, 40, 28);

/** A round bar along a smooth path. */
export const tube = (points: [number, number, number][], radius: number) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.35), 48, radius, 16);

/** Mixes a colour with white (amount above 0) or a warm black (below 0). */
export const mix = (color: string, amount: number) =>
  new THREE.Color(color).lerp(new THREE.Color(amount > 0 ? "#fffaf5" : "#1c0d11"), Math.abs(amount));
