// Tunable values for the KAL scroll scene (documented in README.md). No three.js imports here,
// so the page bundle can read them without pulling in the 3D code.

export type Keyframe = { p: number; pos: [number, number, number]; look: [number, number, number] };

/** Camera path. p = scroll progress (0..1). Eased between neighbours. */
export const KEYFRAMES: Keyframe[] = [
  { p: 0.0, pos: [0, 0.4, 7.5], look: [0, 0, 0] }, // wide shot
  { p: 0.33, pos: [6.5, 0.6, 2.5], look: [0, 0, 0] }, // side profile
  { p: 0.66, pos: [-2.4, 0.5, 3.0], look: [-1.3, 0, 0] }, // nose close-up
  { p: 1.0, pos: [0, 6.8, 1.0], look: [0, 0, 0] }, // top-down
];
/** Fewer keyframes on small screens. */
export const MOBILE_KEYFRAMES: Keyframe[] = [KEYFRAMES[0], KEYFRAMES[1], KEYFRAMES[3]];

export const ROTATION_Y: [number, number] = [-0.6, 0.8]; // radians at p=0 and p=1
export const SMOOTHING = 0.08; // lerp factor toward the real scroll progress
export const MODEL_SIZE = 4; // model is auto-fitted to this many world units wide

export type Hotspot = {
  point: [number, number, number];
  /** progress range where the ring is visible */
  range: [number, number];
  label: string;
  ref: string;
};

/** Model-space points that hotspot rings are pinned to. */
export const HOTSPOTS: Hotspot[] = [
  { point: [-1.3, 0.27, 0.0], range: [0.05, 0.4], label: "Nose section", ref: "A-01" },
  { point: [0.7, 0.12, -1.0], range: [0.3, 0.7], label: "Wing planform", ref: "A-02" },
  { point: [1.65, 0.0, 0.0], range: [0.6, 0.95], label: "Propulsion", ref: "A-03" },
];

/** HUD names for each camera keyframe (same order as KEYFRAMES). */
export const SHOT_NAMES = ["Wide", "Profile", "Nose", "Top-down"] as const;

export const ease = (t: number) => t * t * (3 - 2 * t); // smoothstep

