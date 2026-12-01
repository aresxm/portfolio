# Maulana Ahmad Zakaria — Personal Developer Portfolio (`MAZ.`)

A modern, dark-mode-first developer portfolio built with **React 18**, **Vite 5**, **TypeScript 5**, **Tailwind CSS 3.4**, and **Lucide Icons**. Designed around a clean engineering-workspace aesthetic (`#0B0D10` charcoal base, `#12161C` elevated surfaces, electric cyan and subtle emerald accents, Inter + JetBrains Mono typography) and structured so every section can be updated from `src/data/`.

---

## 1. Project Folder Structure

```text
maulana-portfolio/
├── .github/workflows/deploy-pages.yml   # Automated GitHub Pages CI/CD
├── public/
│   └── images/
│       └── README.txt                   # Drop profile, project & creative images here
├── src/
│   ├── components/
│   │   ├── About.tsx                    # Personal narrative, 3 dimensions & snapshot
│   │   ├── CircuitTerminalVisual.tsx    # Interactive workspace terminal + SVG circuit
│   │   ├── Contact.tsx                  # Contact section & copy/link cards
│   │   ├── CreativeCorner.tsx           # Filterable masonry visual gallery
│   │   ├── EngineeringLab.tsx           # Filterable lab notebook cards
│   │   ├── Experience.tsx               # Leadership & competition timeline
│   │   ├── Footer.tsx                   # Minimal footer
│   │   ├── Hero.tsx                     # Hero section + profile portrait frame
│   │   ├── Navbar.tsx                   # Sticky nav, mobile drawer & theme toggle
│   │   ├── ProjectModal.tsx             # Full project detail modal
│   │   ├── Projects.tsx                 # Featured projects grid
│   │   ├── ProjectSchematic.tsx         # Custom SVG schematic placeholders
│   │   └── Skills.tsx                   # Categorized skills (no percentage bars)
│   ├── data/                            # <-- EDIT THESE FILES TO UPDATE CONTENT
│   │   ├── contact.ts
│   │   ├── creative.ts
│   │   ├── experience.ts
│   │   ├── experiments.ts
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── types/portfolio.ts               # TypeScript interfaces
│   ├── App.tsx
│   ├── index.css                        # Theme tokens & micro-animations
│   └── main.tsx
├── index.html                           # SEO & OpenGraph metadata
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json                          # Vercel deployment config
└── vite.config.ts                       # Dynamic base path for Vercel + GH Pages
```

---

## 2. Installation & Local Development

Requires **Node.js 18+** (Node 20 LTS recommended).

```bash
# 1. Unzip and enter the project folder
cd maulana-portfolio

# 2. Install dependencies
npm install

# 3. Start local dev server (http://localhost:5173)
npm run dev

# 4. Run TypeScript check and production build
npm run typecheck
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## 3. GitHub Repository Setup

```bash
git init
git add .
git commit -m "Initial commit: Maulana Ahmad Zakaria developer portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

---

## 4. Deploying to Vercel (Recommended)

1. Push your repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
3. Vercel automatically detects **Vite** (`vercel.json` is already included):
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**. Every push to `main` automatically triggers a fresh production deployment at the root path (`/`).

---

## 5. Deploying to GitHub Pages (Base-Path Compatible)

This repository uses hash-anchor navigation (`#projects`, `#about`, etc.) instead of History API sub-routes, which prevents 404 refresh errors on GitHub Pages.

1. In `vite.config.ts`, `base` reads `process.env.VITE_BASE_PATH || '/'`.
2. The included `.github/workflows/deploy-pages.yml` automatically sets `VITE_BASE_PATH=/${{ github.event.repository.name }}/` during build.
3. In your GitHub repository, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Push to `main`. Your site will publish at `https://<your-username>.github.io/<your-repo-name>/`.
5. **Important for local images:** Always use relative paths (`./images/profile.jpg`, not `/images/profile.jpg`) so assets resolve properly under both `/` (Vercel) and `/<repo-name>/` (GitHub Pages).

---

## 6. Replacing Your Profile Picture

1. Save a square or 4:5 portrait photo to `public/images/profile.jpg`.
2. Open `src/data/profile.ts`.
3. Update `avatarUrl`:
   ```ts
   avatarUrl: './images/profile.jpg',
   ```

---

## 7. Adding Projects, Experiments, Achievements & Creative Work

- **Add a Project:** Append a new object to `projectsData` in `src/data/projects.ts`. Place screenshots in `public/images/projects/` and set `imageUrl: './images/projects/your-file.jpg'`.
- **Add an Engineering Lab Note:** Append a new entry to `experimentsData` in `src/data/experiments.ts`.
- **Add Experience / Achievements:** Add an object to `experienceData` in `src/data/experience.ts`.
- **Add Creative Corner Artwork:** Put the image in `public/images/creative/` and add an entry to `creativeData` in `src/data/creative.ts` with `imageUrl`.
- **Add Confirmed Skills:** Add items to `skillsData` in `src/data/skills.ts` with `status: 'confirmed'` or `'exploring'`.

---

## 8. Checklist of Missing Information to Fill In

- [ ] **Profile photo:** Add `public/images/profile.jpg` and set `avatarUrl` in `src/data/profile.ts`.
- [ ] **Contact details:** Replace placeholders in `src/data/contact.ts` (Email, GitHub, LinkedIn, optional Instagram).
- [ ] **Project repositories:** Add GitHub repo URLs (`githubUrl`) in `src/data/projects.ts` once published.
- [ ] **Project photos & reflection notes:** Replace schematic placeholders with real hardware/event photos and fill in the `[Editable placeholder]` challenges/contribution fields for AMANAH, WasteWise, Birthday Robot, and Sisa Jadi Asa.
- [ ] **Confirmed programming languages & tools:** Add your confirmed languages (e.g., C++, Python, JavaScript) and dev tools (e.g., Git, VS Code) to `src/data/skills.ts`.
- [ ] **Creative Corner images:** Add your graphic design, edits, and visual projects in `public/images/creative/` and `src/data/creative.ts`.
