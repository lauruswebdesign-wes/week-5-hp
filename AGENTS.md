<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Stack & Constraints
- **Framework:** Latest Next.js using the App Router (`app/` at the project root).
- **Language:** JavaScript only (`.js` extensions for all pages, layouts, and components). Never create TypeScript (`.ts` or `.tsx`) files.
- **Folder Structure:** No `src/` directory. Keep `app/` and `components/` directly at the project root.
- **Imports:** Use standard relative import paths (e.g., `../components/CardGrid`). Never use path aliases like `@/`.
- **Styling:** Tailwind CSS only. Do not create CSS modules or inline style objects unless dynamically required.

## Component Architecture
- All reusable components live in the root `components/` folder as `.js` files:
  - `Header.js` and `Footer.js` are already imported in `app/layout.js`. Do not re-import them inside page files.
  - `app/page.js` (Home page) fetches the API data on the server, slices the list, and passes it to `CardGrid`.
  - `components/CardGrid.js` receives the character list via props and renders a responsive grid of `Card` components.
  - `components/Card.js` displays an individual character card.

## Next.js Image Rules
- Always use `next/image` (`<Image />`) for character portraits.
- Configure `ik.imagekit.io` (pathname `/hpapi/**`) under `images.remotePatterns` in `next.config.mjs`.
- Provide a clean fallback placeholder box or local fallback image when `character.image` is an empty string (`""`). Never pass an empty string to `next/image`.

## Data Source & Card UI Rules
- **API Endpoint:** `https://hp-api.onrender.com/api/characters`
- **Character Limit:** Limit the rendered output to **25–30 characters** (slice the first 25–30 items from the API response) rather than rendering all 400+ characters.
- **Displayed Fields:** `name`, `house`, `ancestry`, `wand` (`wand.wood` and `wand.core`), `image`, and `patronus`.
- **Card Layout & Visuals:**
  - Horizontal two-column card with a thin black border (`#000000`) and white background (`#FFFFFF`).
  - Left column: Character portrait filling the card height (`object-cover`).
  - Right column:
    - Top: Large bold character `name` in black.
    - Full-width house banner bar with centered bold text.
    - Below banner: Left-aligned stack showing `ancestry` (plain value), **wand:** `wood, core`, and **patronus:** `patronus` (note: `patronus` is a plain string in the API, not wood/core).
- **House Banner Colors (centered bold text):**
  - **Gryffindor:** `#7F0909` background with `#FFFFFF` text
  - **Slytherin:** `#1A472A` background with `#FFFFFF` text
  - **Ravenclaw:** `#0E1A40` background with `#FFFFFF` text
  - **Hufflepuff:** `#ECB939` background with `#000000` text (or `#B68B1E` with `#FFFFFF` text)
  - **Not Available / Other:** `#4B5563` background with `#FFFFFF` text
- **Empty Data Handling:**
  - When `house`, `ancestry`, or `patronus` is an empty string (`""`), display `"Not Available"`.
  - For `wand`, if both `wand.wood` and `wand.core` are empty, display `"Not Available"`; if only one is present, display that single value without a trailing or leading comma.
  - When `image` is an empty string (`""`), render a clean fallback placeholder rather than passing `""` to `next/image`.
