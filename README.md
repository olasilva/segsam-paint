# SegSam Paint: Frontend (React + Vite)

Public website plus the admin area at `/admin`.

## Run locally
Start the backend first (see its README), then:
```bash
npm install
npm run dev               # http://localhost:5173
```
In development the Vite proxy forwards `/api` and `/uploads` to `http://localhost:5000`.

## Pages
- `/` Home: hero showing the latest posted job, Recent work (6 newest), services, process, quote form
- `/work` all projects with category filter, `/work/:id` project gallery
- `/admin/login`, `/admin` (works + messages), `/admin/works/new`, `/admin/works/:id/edit`

## Posting new work
Log in at `/admin`, click **Post new work**, add a title, photos and details, then **Publish work**.
The newest post appears at once as the "Latest job" in the hero and first in Recent work.

## Before launch: edit `src/config.js`
Phone, WhatsApp number, email, address, opening hours, services, process steps and work categories are placeholders. Replace them with SegSam Paint's real details.

## Deploying
```bash
cp .env.example .env      # set VITE_API_URL=https://your-backend-url
npm run build             # outputs dist/
```
Upload `dist/` to Netlify, Vercel or any static host. Add a rewrite so every path serves `index.html`
(Netlify: a `public/_redirects` file containing `/* /index.html 200`).
