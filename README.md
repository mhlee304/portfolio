# Matthew H. Lee — Portfolio

A clean, minimal portfolio built with **React + TypeScript + Vite**. Inspired by the design sensibility of Stripe and Google — "less is more" — with light colors, crisp typography, and unique animated SVG illustrations for each project.

## Stack

- **React 18** + **TypeScript**
- **Vite** (fast dev server + build)
- **CSS Modules** (scoped styles, no extra dependencies)
- **Google Fonts**: Bricolage Grotesque, Lora, JetBrains Mono

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## Build for Production

```bash
npm run build
# Output goes to /dist — deploy to GitHub Pages, Vercel, or Netlify
```

## Deploy to GitHub Pages

1. Push the project to a GitHub repo
2. Install the gh-pages helper:
   ```bash
   npm install --save-dev gh-pages
   ```
3. Add to `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Add `base` to `vite.config.ts`:
   ```ts
   export default defineConfig({
     base: '/your-repo-name/',
     plugins: [react()],
   })
   ```
5. Run `npm run deploy`

## Project Structure

```
src/
├── components/
│   ├── Nav.tsx / Nav.module.css       # Sticky nav
│   ├── Hero.tsx / Hero.module.css     # Hero + experience list
│   ├── ProjectCard.tsx / .module.css  # Each project card
│   ├── ProjectAnimations.tsx          # SVG animations per project
│   ├── About.tsx / About.module.css   # About + skills + awards
│   └── Footer.tsx / Footer.module.css # Footer + contact
├── data/
│   └── content.ts                     # All text content — edit here!
├── styles/
│   └── global.css                     # Design tokens + resets
├── App.tsx / App.module.css
└── main.tsx
```

## Customization

All content lives in `src/data/content.ts` — edit your name, bio, experience, and projects there.

Design tokens (colors, fonts, spacing) are in `src/styles/global.css` as CSS variables.

Each project has its own animated SVG in `src/components/ProjectAnimations.tsx`.
