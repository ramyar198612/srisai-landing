# SRI SAI landing page (React + PHP + MySQL/PostgreSQL)

Public site at `/`, admin panel at `/admin`. Every section's text and images are editable in the admin; images upload to Cloudinary.

## Run locally (MySQL)
1. Create the DB: `CREATE DATABASE srisai CHARACTER SET utf8mb4;`
2. `cd backend && cp .env.example .env` (set DB_USER/DB_PASS, APP_SECRET, ADMIN_PASS, Cloudinary keys)
3. `php seed.php` (creates tables, default content, admin user) then `php -S localhost:8000 -t public public/index.php`
4. `cd frontend && cp .env.example .env && npm install && npm run dev` -> http://localhost:5173 (admin: /admin)

## Deploy
**Database (Render):** New > PostgreSQL. Copy host, db name, user, password.
**Backend (Render):** New > Web Service > Docker, root directory `backend` (or use `render.yaml`). Set env vars from `backend/.env.example` with `DB_DRIVER=pgsql`, the Postgres values, `FRONTEND_URL` = your Vercel URL, `ADMIN_PASS`, Cloudinary keys. Tables and content are created automatically on start.
**Frontend (Vercel):** import repo, root directory `frontend`, env `VITE_API_URL` = your Render URL (no trailing slash).

Same code runs on both databases: `DB_DRIVER=mysql` locally, `pgsql` on Render (schemas in `backend/sql`).
Change the admin password env var before first deploy; the admin is created only once.
