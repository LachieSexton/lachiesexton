# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page portfolio site for Lachie Sexton, a ServiceNow developer. React 19 + Vite 6, plain JSX (no TypeScript), no router, no CSS framework. ESLint 9 (flat config, `eslint.config.js`) and Prettier (`.prettierrc.json`; `src/styles.css` is ignored to keep its dense one-line rules). Unit tests use Vitest + React Testing Library (see Testing).

## Design priorities

- **User experience comes first.** Judge every change by how it feels to a visitor: readable, easy to navigate, fast, accessible, and comfortable on mobile. If a change looks good but makes the site harder to use, don't make it.
- **The vibe is warm and groovy, but calm, honest and uncluttered (KISS).** Earthy colours, rounded pill and arch shapes, friendly serif headings and relaxed, unhurried motion. Warmth comes from the palette, type and shapes, not from decoration. Avoid cold, corporate or techy styling such as stark whites, neon or fast flashy animation.
- Copy should sound like Lachie talking: plain, friendly and first person, never salesy or jargon-heavy.

## Design system: colours and typography

The colours below are what `src/styles.css` uses today. Always reuse them. **Ask before introducing any new colour, gradient or font.**

### Brand palette

| Name         | Hex       | Token                           |
| ------------ | --------- | ------------------------------- |
| Bone         | `#DED3BF` | `--bone`, `--bg`, `--door-arch` |
| Harvest Gold | `#E2C185` | `--gold`                        |
| Raw Sienna   | `#CC7952` | `--sienna`, `--door-bg`         |
| Rust         | `#8B3E31` | `--rust`, `--accent`            |
| Charcoal     | `#474344` | `--charcoal`, `--band`          |

### Tokens (`:root` in `styles.css`)

| Token                         | Hex       | Use for                                                                                                              |
| ----------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------- |
| `--bg`                        | `#DED3BF` | Page background and sticky header (Bone). Never white.                                                               |
| `--ink`                       | `#2F2B28` | Headings, nav, default text (9.5:1 on Bone)                                                                          |
| `--body`                      | `#4F4740` | Hero lede                                                                                                            |
| `--muted`                     | `#4F4740` | Intro paragraphs, lifecycle copy, contact text, footer                                                               |
| `--subtle`                    | `#5E5245` | Small print such as hero credentials (5.1:1 on Bone; don't go lighter)                                               |
| `--rust`                      | `#8B3E31` | Eyebrow labels, link and nav hover (5.0:1 on Bone)                                                                   |
| `--accent`                    | `#8B3E31` | Primary button fill, focus outline                                                                                   |
| `--accent-ink` / `--offwhite` | `#FBF6EC` | Text on primary buttons                                                                                              |
| `--surface`                   | `#F3ECDF` | Light panels: lifecycle tabs and panel, contact box                                                                  |
| `--gold`                      | `#E2C185` | Decorative fills: first service card, selected lifecycle tab, avatar ring, cert dots; gold headings on dark surfaces |
| `--sienna`                    | `#CC7952` | Decorative: second service card, lifecycle rule and bullets                                                          |
| `--band`                      | `#474344` | Approach band background (Charcoal)                                                                                  |
| `--band-ink`                  | `#EFE4D2` | Text on the Approach band                                                                                            |
| `--divider`                   | `#C9BB9F` | Hairline borders (nav bottom border)                                                                                 |
| `--door-bg`                   | `#CC7952` | Entrance screen background                                                                                           |
| `--door-arch`                 | `#DED3BF` | Entrance doorway arch                                                                                                |

Defined but currently unused: `--charcoal`, `--phase-hover`, `--rule`.

### Code card and certifications strip (raw hex, not yet tokens)

These dark-surface colours are written directly in the `.code-card*`, `.tk-*` and `.certs` rules. Reuse these exact values; if you touch them, consider promoting them to tokens.

| Hex       | Use                                                                  |
| --------- | -------------------------------------------------------------------- |
| `#2B241F` | Code card and certifications strip background                        |
| `#3D332C` | Code card header border, type pill background                        |
| `#EDE3D2` | Default code text, cert strip text                                   |
| `#CDBFA9` | Code file name, cert issuer text                                     |
| `#A8977F` | Code comments                                                        |
| `#E2C185` | Code strings, type pill text, active carousel dot (same as `--gold`) |
| `#E59B82` | Code keywords                                                        |
| `#5A4C41` | Inactive carousel dots                                               |

Text on coloured cards: `#2B2627` on the gold and sienna service cards, `#F6EEDF` on the rust card, `#2E2A2B` on the selected gold lifecycle tab.

### Usage rules

- Primary buttons: `--accent` background, `--accent-ink` text, fully rounded pills with at least a 44px touch target. One primary button per section.
- Secondary actions are underlined text links in `--ink`, turning `--rust` on hover.
- **Gold and sienna are never text on Bone or `--surface`** (1.2:1 and 2.2:1). Gold text is fine on dark surfaces (`--band`, `#2B241F`).
- Nav sits on `--bg` with a 1px `--divider` bottom border. No coloured header bar.
- Shapes: pills for buttons, arches (`border-radius:999px 999px 0 0` or similar) for the entrance door, service cards and lifecycle tabs, big soft radii for panels and the band.
- No gradient washes, glows, emoji or decorative clutter. Subtle shadows only (e.g. the code card). The only gradient is the edge-fade mask on the cert strip.
- Text contrast must meet WCAG AA (4.5:1 for normal text). All pairings listed above pass (the tightest is `#2B2627` on sienna at 4.6:1); check any new pairing before using it.

### Typography

- Headings: **Fraunces** 600, letter-spacing -0.02em on large headings (hero h1), -0.01em elsewhere.
- Body and UI: **Figtree** 400 / 500 / 600.
- Code: **JetBrains Mono** 400 (`--mono`, defined on `.code-card`).
- All three load from Google Fonts (`index.html`). Stacks: `--serif`, `--sans` in `:root`.
- Eyebrow labels: Figtree 15px, 600, uppercase, letter-spacing 0.08em, `--rust`.
- Body text: 17px base (hero lede 20px), line-height about 1.6.

## Commands

```bash
npm install
npm run dev       # dev server, usually http://localhost:5173
npm run build     # static output in dist/ (deployable to Netlify / Cloudflare Pages)
npm run preview   # serve the built dist/
npm test          # run the unit tests once
npm run test:watch
npm run coverage  # tests + coverage report; fails if any metric drops below 90%
npm run lint      # ESLint
npm run format    # Prettier, writes changes (format:check only checks)
```

Append any hash (e.g. `http://localhost:5173/#home`) to skip the entrance screen while developing.

## Architecture

- **Content is separated from markup.** Most copy lives in `src/content.js` (`site`, `services`, `lifecycle`, `principles`, `certifications`); the rotating hero code samples live in `src/snippets.js`. Components import these arrays and map over them. Change words there, not in JSX — except Hero, About and Entrance, whose text is written directly in the component.
- **Entrance gate (`src/App.jsx`).** On load, a full-screen `Entrance` dialog (a Bone doorway on Sienna) covers the page. `entered` state unlocks the page (removes `body.locked`, clears `inert` on the page wrapper, focuses `<main>`); `gone` unmounts the entrance 1000 ms later, after its CSS exit animation (door scales up over .95s, fades out by .95s). Any URL hash sets both to true at start. Keep the 1000 ms timer in sync with the `.entrance` / `.door` transitions in `styles.css`.
- **Navigation is in-page anchors only.** Header links target section `id`s (`#services`, `#about`, `#contact`, `#top`, …). `scroll-padding-top` in CSS offsets the sticky header. Note: the header links to `#writing`, but no section has that id yet.
- **Styling is one global stylesheet**, `src/styles.css`, written in dense one-line rules (CRLF line endings). Tokens, font stacks and `--certs-h` live in `:root` at the top.
- **Accessibility and motion conventions** the existing code follows consistently: 44px minimum tap targets, `:focus-visible` outlines, `aria-hidden` on duplicated decorative content (e.g. the seamless-loop cert row renders the list twice), and `prefers-reduced-motion` respected both in CSS (global block at the bottom of `styles.css` kills animations and stops the cert strip scrolling) and in JS (`CodeCard` stops auto-rotating).
- **`CodeCard`** has its own tiny regex syntax highlighter (comments, single-quoted strings, a fixed keyword list) suited to ServiceNow-style ES5 JavaScript. Snippets with other syntax (template literals, double quotes, `let`/`const`) won't be highlighted unless `TOKENS` is extended.

## Testing

**Code that gets pushed must pass the tests with coverage at or above 90%** for statements, branches, functions and lines. The threshold is enforced in `vite.config.js`, so `npm run coverage` fails if it drops. Coverage is currently 100%; don't let it slip.

- **Only run the tests right before pushing**, to save tokens. Don't run `npm test` or `npm run coverage` after each edit, or before calling work done. Run `npm run coverage` once just before a push (or when the user asks), and fix anything it reports before pushing.
- **New code ships with tests.** A new component gets a `Name.test.jsx` next to it (`src/components/`); new logic or content arrays get tests in the same change. Write them as you go, even though they only run before a push.
- **Stack:** Vitest (jsdom), `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`. Config is the `test` block in `vite.config.js`; global setup is `src/test/setup.js`.
- **Test behaviour, not markup.** Query by role and accessible name (`getByRole('tab', { name })`), and assert what a visitor experiences: focus, `aria-*` state, keyboard support, text shown. Accessibility conventions (focus moves, `aria-hidden` on duplicate lists, reduced motion) are worth testing explicitly.
- **Read expected copy from `content.js` / `snippets.js`** instead of hard-coding it, so wording changes don't break tests. `src/content.test.js` checks the content arrays have every field and unique keys.
- **Timers:** use `vi.useFakeTimers()` and `act(() => vi.advanceTimersByTime(ms))` for `CodeCard` rotation and the App entrance timeout. Fake timers are reset after each test.
- **`matchMedia`:** jsdom lacks it, so `setup.js` stubs it. Import `reducedMotion` from `src/test/setup.js`, set `reducedMotion.matches = true`, and call `reducedMotion.emit()` to simulate the setting changing.
- **App's hash check runs at import time**, so `App.test.jsx` sets the URL then uses `vi.resetModules()` and a dynamic import for each render.
- **Excluded from coverage:** `src/main.jsx` (entry point only) and `src/components/Marquee.jsx` (unfinished). Remove `Marquee.jsx` from the exclude list and add `Marquee.test.jsx` when it's wired in.

## Work in progress

`src/components/Marquee.jsx` is untracked and not yet used in `App.jsx`. It imports `skills` from `src/content.js`, which does not exist yet — add a `skills` array of strings there (and the `.marquee*` styles) before wiring it in, or the build will fail.
