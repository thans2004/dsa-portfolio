# Portfolio + DSA tracker
React 18, Vite, Tailwind CSS 3. No backend needed.

## Run
1. Install Node.js 20 or 22 (LTS).
2. Unzip, open a terminal in this folder.
3. `npm install`
4. `npm run dev` and open the printed URL.
5. `npm test` checks the tracker logic. `npm run build` creates `dist/`.

## Make it yours
- `src/data.js`: name, links, projects, skills.
- `public/resume.pdf`: replace with your resume (same file name).
- `index.html`: page title.

## Deploy on Netlify
- Quick: run `npm run build`, drag `dist` onto https://app.netlify.com/drop
- From GitHub: Add new project, import the repo. `netlify.toml` sets everything.

## Deploy on GitHub Pages
1. Push this folder to a repo's `main` branch (include `.github`).
2. Repo Settings > Pages > Source: GitHub Actions.
3. Re-run the workflow if the first run failed before step 2.

## Data
Saved in the browser's localStorage, so it is per browser and per site address.
Visitors see their own empty tracker, not yours. Use Export / Import to move or back up data.
The heatmap shows problems logged here, not GitHub commits.

## How the code works
- `App.jsx`: page sections. `Tracker.jsx`: form, stats, heatmap, list.
- `logic.js`: dates, streaks, validation (tested in `test/`).
