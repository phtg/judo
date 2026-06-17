# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server at http://localhost:5173
npm run build     # tsc type-check then Vite production build
npm run lint      # ESLint
npm run preview   # preview production build locally
```

No test suite yet.

## Architecture

**Stack:** React 19 + TypeScript (strict `verbatimModuleSyntax`) + Tailwind CSS v4 via `@tailwindcss/vite`. No router — single-page, state-only navigation.

### Data flow

```
src/data/techniques/types.ts        ← Technique / SvgFrame / TipColor types
src/data/techniques/figures.tsx     ← Judoka / Mat SVG primitives (TORI=#c0392b, UKE=#2980b9)
src/data/techniques/*.tsx           ← one file per technique, exports a Technique object
src/data/techniques/placeholders.tsx← 3-frame stubs for unfinished techniques
src/data/curriculum.ts              ← BELT_TIPS array (ordered tip sequence), imports all techniques
```

`BELT_TIPS` is the single source of truth for curriculum order and tip metadata (Tailwind colour classes, label). The `Technique` type owns its frames; each frame holds a `Component: React.FC` that renders an inline SVG.

### UI layer

```
App.tsx
 ├─ BeltRoad       sticky top strip, one dot per tip, tap scrolls to section
 ├─ TipSection[]   one per belt tip, grid of TechniqueCards
 └─ TechniqueViewer  fullscreen overlay, shown when a technique is selected
```

`TechniqueViewer` owns play/pause state, speed (`BASE_MS / speed` interval), frame index, and swipe detection via `touchstart`/`touchend` delta.

### TypeScript rules to follow

- `verbatimModuleSyntax` is enabled — always use `import type` for type-only imports.
- `noUnusedLocals` / `noUnusedParameters` are errors — don't leave dead variables.
- React JSX transform is active — no need to import React for JSX, but `import type React` is required when using `React.FC`, `React.TouchEvent`, etc. as types.

### Adding a new technique

1. Create `src/data/techniques/<id>.tsx` — export a `Technique` with `frames: SvgFrame[]`.
2. Each frame's `Component` is a zero-prop function returning an `<svg viewBox="0 0 220 280">`. Use `Judoka` + `Mat` from `figures.tsx`. Place label text at `y={H-8}`.
3. Import and add it to the appropriate `BeltTip.techniques` array in `curriculum.ts`.
4. Remove the corresponding placeholder export from `placeholders.tsx` if one exists.
