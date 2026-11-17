import { describe, expect, it } from "vitest";
import { Quaternion } from "three";
import { quaternionFromEuler, rollTarget, topFace } from "./dice";
import { sectionForFace, type FaceNumber } from "./sections";

const faces: FaceNumber[] = [1, 2, 3, 4, 5, 6];

describe("dice", () => {
  it("rests with 1 on top before any roll", () => {
    expect(topFace(new Quaternion())).toBe(1);
  });

  for (const face of faces) {
    it(`lands with ${face} facing up whatever the spins and yaw`, () => {
      for (let yaw = 0; yaw < 4; yaw++) {
        const q = quaternionFromEuler(rollTarget(face, { x: 2, y: 1, z: -1 }, yaw));
        expect(topFace(q)).toBe(face);
      }
    });
  }

  it("maps each face to its chapter", () => {
    expect(sectionForFace(1).path).toBe("/introduction");
    expect(sectionForFace(2).path).toBe("/about");
    expect(sectionForFace(3).path).toBe("/education");
    expect(sectionForFace(4).path).toBe("/experience");
    expect(sectionForFace(5).path).toBe("/work");
    expect(sectionForFace(6).path).toBe("/contact");
  });

  it("gives each face its chapter colour", () => {
    expect(faces.map((f) => sectionForFace(f).hex)).toEqual([
      "#F6D9D9", "#F5E8B8", "#DCE9D7", "#D8E8F5", "#E7DDF3", "#F5DFCC",
    ]);
  });
});
