// The single source of truth for the dice: face number -> chapter page.
// The 3D dice, the chapter nav and the roll result all read from this list.
export type FaceNumber = 1 | 2 | 3 | 4 | 5 | 6;

export type Section = {
  face: FaceNumber;
  slug: string;
  path: "/introduction" | "/about" | "/education" | "/experience" | "/work" | "/contact";
  title: string;
  colorName: string;
  /** Hex used only by the 3D dice material; pages use the matching --face-N token. */
  hex: string;
};

export const SECTIONS: readonly Section[] = [
  { face: 1, slug: "introduction", path: "/introduction", title: "Introduction", colorName: "Blush Pink", hex: "#F6D9D9" },
  { face: 2, slug: "about", path: "/about", title: "About Me", colorName: "Butter Yellow", hex: "#F5E8B8" },
  { face: 3, slug: "education", path: "/education", title: "Education", colorName: "Sage Green", hex: "#DCE9D7" },
  { face: 4, slug: "experience", path: "/experience", title: "Experience", colorName: "Powder Blue", hex: "#D8E8F5" },
  { face: 5, slug: "work", path: "/work", title: "Additional Experience & Activities", colorName: "Lavender", hex: "#E7DDF3" },
  { face: 6, slug: "contact", path: "/contact", title: "Contact", colorName: "Soft Peach", hex: "#F5DFCC" },
];

export function sectionForFace(face: FaceNumber): Section {
  const s = SECTIONS.find((x) => x.face === face);
  if (!s) throw new Error(`No section for face ${face}`);
  return s;
}

/** Literal class names so Tailwind keeps them. */
export const FACE_BG: Record<FaceNumber, string> = {
  1: "bg-face-1",
  2: "bg-face-2",
  3: "bg-face-3",
  4: "bg-face-4",
  5: "bg-face-5",
  6: "bg-face-6",
};

/** Pip positions on a 3x3 grid (0 = top-left, 8 = bottom-right). */
export const PIPS: Record<FaceNumber, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};
