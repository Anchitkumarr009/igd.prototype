# KAL scroll experience

Used only on `/products/ig-kal`. Other product pages are unchanged.

## Assets (all optional, drop-in)
- `public/models/ig-kal.glb` – currently `KAL_UAV.glb` (3.4 MB, uncompressed; nose on -Z, rotated 90° in `GlbModel` so the nose faces -X). It is auto-centred and scaled to `MODEL_SIZE`.
  If missing or it fails to load, a built-in 3D stand-in (`ProceduralKal`: delta wing, fuselage, winglets, spinning prop) is shown.
  Without WebGL or with reduced motion the static cutout image is shown.
- `public/videos/kal-intro.mp4` – looping muted intro clip. If missing, the product image is used.

## Tweakable values (`config.ts`)
Camera path (`KEYFRAMES`, eased with smoothstep between neighbours):

| p    | camera position   | look at         | shot         |
|------|-------------------|-----------------|--------------|
| 0.00 | [0, 0.4, 7.5]     | [0, 0, 0]       | wide         |
| 0.33 | [6.5, 0.6, 2.5]   | [0, 0, 0]       | side profile |
| 0.66 | [-2.4, 0.5, 3.0]  | [-1.3, 0, 0]    | nose close-up|
| 1.00 | [0, 6.8, 1.0]     | [0, 0, 0]       | top-down     |

- `MOBILE_KEYFRAMES`: wide, side profile, top-down (hotspots off under 768px).
- `ROTATION_Y`: `[-0.6, 0.8]` rad over the scroll.
- `SMOOTHING`: `0.08` lerp factor toward real scroll progress.
- `MODEL_SIZE`: `4` world units.
- `HOTSPOTS`: model-space `point` plus the progress `range` where each ring is visible.
  Set these to real points on your model once `kal.glb` exists.

Scroll wrapper height is `h-[300vh]` in `ScrollSections.tsx`.

## HUD (scroll stage)
Tactical HUD overlay in `ScrollSections.tsx`: grid, corner brackets, shot list (names in `SHOT_NAMES`), HDG/SCAN readout,
and hotspot callouts (`label` + `ref` in `HOTSPOTS`). Accent colour is `--kal-accent` (`#ffb020`) on the stage wrapper and the
loader; the ground grid colour is `sectionColor` in `KalScene.tsx`.
