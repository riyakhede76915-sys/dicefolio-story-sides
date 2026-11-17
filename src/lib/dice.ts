import { Euler, Quaternion, Vector3 } from "three";
import type { FaceNumber } from "./sections";

/**
 * Physical layout of the die in its own (local) space. Opposite faces add up to 7,
 * like a real die. At rest (no rotation) 1 faces up, 2 faces the viewer, 3 faces right.
 */
export const FACE_NORMALS: Record<FaceNumber, [number, number, number]> = {
  1: [0, 1, 0],
  6: [0, -1, 0],
  2: [0, 0, 1],
  5: [0, 0, -1],
  3: [1, 0, 0],
  4: [-1, 0, 0],
};

/** BoxGeometry material order: +X, -X, +Y, -Y, +Z, -Z. */
export const MATERIAL_FACE_ORDER: FaceNumber[] = [3, 4, 1, 6, 2, 5];

/** Euler order used everywhere: yaw (Y) applied last in world space. */
export const EULER_ORDER = "YXZ" as const;

/** Base X/Z tilt that turns the given face to point straight up. */
const FACE_TILT: Record<FaceNumber, { x: number; z: number }> = {
  1: { x: 0, z: 0 },
  6: { x: Math.PI, z: 0 },
  2: { x: -Math.PI / 2, z: 0 },
  5: { x: Math.PI / 2, z: 0 },
  3: { x: 0, z: Math.PI / 2 },
  4: { x: 0, z: -Math.PI / 2 },
};

export type RollTarget = { x: number; y: number; z: number };

/**
 * Final rotation for a roll that lands on `face`. Extra full turns make the die
 * tumble; whole turns never change which face ends up on top.
 */
export function rollTarget(
  face: FaceNumber,
  spins: { x: number; y: number; z: number },
  yawQuarterTurns: number,
): RollTarget {
  const tilt = FACE_TILT[face];
  const TAU = Math.PI * 2;
  return {
    x: tilt.x + TAU * spins.x,
    y: (Math.PI / 2) * yawQuarterTurns + TAU * spins.y,
    z: tilt.z + TAU * spins.z,
  };
}

/** Which face points up for a given orientation — read from the die itself. */
export function topFace(q: Quaternion): FaceNumber {
  let best: FaceNumber = 1;
  let bestY = -Infinity;
  const v = new Vector3();
  for (const key of Object.keys(FACE_NORMALS)) {
    const face = Number(key) as FaceNumber;
    v.set(...FACE_NORMALS[face]).applyQuaternion(q);
    if (v.y > bestY) {
      bestY = v.y;
      best = face;
    }
  }
  return best;
}

export function quaternionFromEuler(r: RollTarget): Quaternion {
  return new Quaternion().setFromEuler(new Euler(r.x, r.y, r.z, EULER_ORDER));
}

export function randomFace(rand: () => number = Math.random): FaceNumber {
  return (Math.floor(rand() * 6) + 1) as FaceNumber;
}
