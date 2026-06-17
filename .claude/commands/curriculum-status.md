# Show curriculum completion status

Audit the curriculum and report which techniques have real SVG frames and which are still placeholders.

## Steps

1. Read `src/data/techniques/placeholders.tsx` and collect all exported technique IDs (the first argument to each `placeholder(...)` call).

2. Read `src/data/curriculum.ts` and collect all technique IDs across all `BELT_TIPS`.

3. For each belt tip (in order: yellow → orange → green → blue → brown), print a table:

```
Gele tip (yellow)
  ✅ ushiro-ukemi    — Ushiro-ukemi         (ukemi, 4 frames)
  ✅ o-goshi         — O-goshi              (tachi_waza, 5 frames)
  ✅ hon-kesa-gatame — Hon-kesa-gatame      (ne_waza, 4 frames)

Oranje tip (orange)
  🔲 yoko-ukemi      — Yoko-ukemi           (ukemi, placeholder)
  🔲 osoto-gari      — Osoto-gari           (tachi_waza, placeholder)
  ...
```

4. Print a summary line: `X / Y techniques have full frames.`

## What counts as a "real" technique

A technique is real (✅) if its ID does **not** appear in `placeholders.tsx`. It is a placeholder (🔲) if it does.

Do not run any build or install commands — this is a read-only status check.
