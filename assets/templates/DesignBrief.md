# UI/UX Design Brief (`DesignBrief.md`)

## 1. Aesthetic Direction & Palette (60-30-10)
- **Theme Mode:** (Light default / Dark default + persisted `[data-theme]` toggle)
- **60% Canvas (`--bg-canvas`):**
- **30% Surface (`--bg-surface` / `--bg-subtle`):**
- **10% Accent (`--accent-primary`):**
- **Semantic Status Tokens:** `success`, `warning`, `error`, `info` (with `-bg` and `-border` pairs for Light & Dark).

## 2. Typography & Spacing
- **Display Font:**
- **Body Font:** (`>= 16px` base, `1.5–1.65` line-height, `clamp()` headings)
- **Spacing Grid:** `4px` / `8px` scale (`--space-1` to `--space-12`)

## 3. Icons, Media & Responsive Breakpoints
- **Icon System:** Inline SVGs (`24x24`, `currentColor`) or verified Lottie JSONs (zero emoji chrome).
- **Breakpoints:** Mobile (`320px–480px`), Tablet (`768px–1024px`), Desktop (`1280px+`).
- **Accessibility:** `>= 44x44px` tap targets, `>= 16px` mobile inputs, `prefers-reduced-motion`, `4.5:1` contrast.