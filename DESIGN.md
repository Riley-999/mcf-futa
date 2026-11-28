# Design and code standard

Every page follows this. Read it before you start.

## Look
- Warm paper background, deep navy for headers and bands, red only for emphasis (links, primary action, key numbers).
- Headings: EB Garamond. Body and UI: Inter.
- Corners are square-ish (`rounded-sm`). No pills, no glass blur, no glow effects.
- Vary section layouts. Do not repeat the same three-card row. Use real photos, never emoji as icons.
- Motion is for meaning: page transition, hero entrance, scroll reveal on key blocks. Not on every element. Reduced-motion is respected globally.

## Tokens
Defined once in `src/index.css`. Use `bg-paper`, `text-ink`, `text-ink-soft`, `border-rule`, `bg-brand-navy`, `bg-brand-navy-deep`, `text-brand-red`. No raw hex values in components.

## Code
- One page per file in `src/pages`. Content lives in `src/data`, not hardcoded in JSX.
- Shared pieces live in `src/components/layout` or `src/components/ui`. Only extract a component when it is used twice.
- Every image has real `alt` text (or `alt=""` if decorative) and `width`/`height`.
- Test at 375px, 768px and 1280px before opening a pull request.
- Never ship a button or link that does nothing. If it needs a backend, it waits for the backend.

## Git
Never push to `main`. One branch per page (`about-page`), open a pull request.
