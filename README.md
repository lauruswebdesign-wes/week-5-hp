# Harry Potter Character Directory

A responsive Next.js web application that fetches and renders character profiles from the [Harry Potter API](https://hp-api.onrender.com/api/characters), built from a custom Figma design using the Next.js App Router, JavaScript, and Tailwind CSS.

**[View Live Demo on Vercel →](https://week-5-hp.vercel.app/)**

---

## Two-Week Design-to-Deployment Process

### Week 1: UI/UX Design & Data Mapping (Figma)
* **Card Component Design:** Created a high-definition horizontal two-column character card in Figma featuring a full-height portrait on the left (`object-cover`) and a structured details panel on the right (`#FFFFFF` background, `#000000` border).
* **House Visual System:** Established color-coded house banners with centered bold typography for quick visual scanning:
  * **Gryffindor:** `#7F0909`
  * **Slytherin:** `#1A472A`
  * **Ravenclaw:** `#0E1A40`
  * **Hufflepuff:** `#ECB939`
  * **Not Available / Other:** `#4B5563`
* **API Schema Audit:** Inspected the live JSON response from `hp-api.onrender.com/api/characters` to map six core fields (`name`, `house`, `ancestry`, `wand`, `image`, and `patronus`), identifying nested object structures (`wand.wood` and `wand.core`) and missing string edge cases.

### Week 2: Front-End Architecture, AI-Assisted Build & Deployment
* **Project Architecture:** Initialized a streamlined Next.js App Router project in plain JavaScript (`.js`) with root-level `app/` and `components/` directories, relative imports, and Tailwind CSS.
* **Agent-Driven Workflow (`AGENTS.md`):** Documented all stack constraints, component hierarchies (`app/layout.js` with `Header`/`Footer` → `app/page.js` → `CardGrid.js` → `Card.js`), and UI fallback rules inside `AGENTS.md` to guide VS Code's Copilot Agent iteratively without TypeScript or boilerplate bloat.
* **Server-Side Fetching & Edge Cases:** Configured `app/page.js` as a React Server Component to fetch and slice the top 30 characters, configured `ik.imagekit.io` in `next.config.mjs` for `next/image` optimization, and standardized empty API fields to display `"Not Available"` alongside `"Image Not Available"` placeholders.
* **Deployment:** Verified production builds locally (`npm run build`) and deployed to [Vercel](https://week-5-hp.vercel.app/) with continuous Git integration.

---

## Project Structure

```text
├── app/
│   ├── layout.js          # Root layout shell with persistent Header & Footer
│   └── page.js            # Server Component fetching & slicing API data
├── components/
│   ├── Header.js          # Global site header
│   ├── Footer.js          # Global site footer
│   ├── CardGrid.js        # Responsive Tailwind grid container
│   └── Card.js            # Individual character card with house theming
├── AGENTS.md              # Project architecture & UI rules for AI coding agents
└── next.config.mjs        # Remote image domain configuration (ik.imagekit.io)
```

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## Tech Stack

* **Framework:** Next.js (App Router)
* **Language:** JavaScript (ES6+)
* **Styling:** Tailwind CSS
* **Image Optimization:** `next/image` (`ik.imagekit.io`)
* **Deployment:** [Vercel](https://week-5-hp.vercel.app/)
