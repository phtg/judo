# Upgrade a placeholder technique with real SVG frames

Given a technique ID (e.g. `osoto-gari`), replace its placeholder implementation with a properly drawn SVG stick-figure sequence.

## Steps

1. **Identify the technique.** Look it up in `src/data/techniques/placeholders.tsx`. Note its `nameJp`, `nameDutch`, `category`, and `tip`.

2. **Research the throw.** Think carefully about the biomechanics:
   - For **tachi-waza** (standing throws): the standard 4–5 frame arc is kumi-kata (grip) → kuzushi (off-balance) → tsukuri (entry/positioning) → kake (execution) → nage (landing).
   - For **ne-waza** (groundwork): approach → positioning → control grip → stable hold.
   - For **ukemi** (breakfalls): starting stance → preparation → the fall → breakfall slap/roll.
   Use Dutch labels for each frame label and Dutch text for the description.

3. **Create the file** at `src/data/techniques/<id>.tsx`. Follow this exact pattern from an existing technique (e.g. `o-goshi.tsx`):
   - `import type { Technique } from './types';`
   - `import { Judoka, TORI, UKE, Mat } from './figures';`
   - `const W = 220, H = 280;` — always this viewBox
   - Each `FrameN` is a named const arrow function (not anonymous) returning an `<svg viewBox="0 0 220 280" width="100%" height="100%">`.
   - Inside each frame: one `<Mat y={H - 30} width={W} />`, one or two `<Judoka>` instances, and a `<text x={W/2} y={H-8} textAnchor="middle" fontSize={12} fill="#555">` with the Dutch phase label.
   - TORI (red `#c0392b`) = the person performing the technique. UKE (blue `#2980b9`) = the person receiving it.
   - Vary `torsoEnd`, `leftArm`, `rightArm`, `leftLeg`, `rightLeg`, and `rotation` across frames to show meaningful pose progression. Don't just repeat the same coordinates.
   - Export a `Technique` object at the bottom with `frames` array where each entry has `label` (short Dutch phase name), `description` (1–2 sentence Dutch coaching cue), and `Component`.

4. **Wire it into the curriculum.** In `src/data/curriculum.ts`, import the new export and add it to the correct `BeltTip.techniques` array (replacing whatever was there from placeholders).

5. **Remove from placeholders.** In `src/data/techniques/placeholders.tsx`, delete the export line for this technique. If no exports remain, delete the file entirely and clean up the import in `curriculum.ts`.

6. **Verify.** Run `npm run build` — it must pass with zero TypeScript errors before finishing.

## Usage

```
/upgrade-technique osoto-gari
```

The argument is the kebab-case technique ID as it appears in `placeholders.tsx`.
