# Trey Visai website

Same design and features as the demo: Path Finder, Universities, Scholarships, Future Simulator, Roadmaps, Dashboards, CV Builder, Interview Prep, Settings, Internships & Jobs, and NGO & Volunteering. The Career Map has been removed.

## 1. Try it locally (Vite)
1. Install dependencies (first time only): `npm install`
2. Start the local dev server: `npm run dev`
3. Open http://localhost:5173

To create a production build: `npm run build` (outputs to `dist/`), and preview with `npm run preview`.

## Project structure
- `index.html` — App entry point
- `src/main.tsx` & `src/boot.ts` — Environment/Supabase setup, data loader, and ordered legacy asset loader
- `src/data/*.json` — Extracted structured JSON datasets (careers, universities, scholarships, quizzes, translations, roadmaps)
- `public/legacy/` — Ordered CSS/JS feature modules and `manifest.json`
- `public/images` -> `images/` — University logos and image assets
- `scripts/extract.py` — Utility script used to split `src/raw-index.html` into `src/data/*.json` and `public/legacy/`

## 2. Turn on real login/signup (Supabase, free)
1. Create a project at https://supabase.com
2. Go to SQL Editor, paste `schema.sql`, then click Run.
3. Copy the Project URL and anon key into `.env` (`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`) or `config.js`.
4. Google login is optional: turn it on under Authentication > Providers > Google.
5. Under Authentication > URL Configuration, add `http://localhost:5173/**` (and your production URL).

## 3. Publish
Run `npm run build` and deploy the `dist/` folder (e.g., drag onto https://app.netlify.com/drop).
