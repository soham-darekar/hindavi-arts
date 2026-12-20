# Hindavi Arts

Hindavi Arts is a React/Vite storefront with a FastAPI backend foundation targeting Vercel, Render, Supabase PostgreSQL, and Cloudinary.

## Local frontend

```powershell
npm install
npm run dev
```

## Local API

1. Install Python 3.12 or newer.
2. Create `backend/.env` from `backend/.env.example` and set your Supabase PostgreSQL connection string.
3. Install dependencies, run the schema migration, and start FastAPI:

```powershell
python -m venv backend/.venv
backend/.venv/Scripts/python -m pip install -r backend/requirements.txt
backend/.venv/Scripts/alembic -c backend/alembic.ini upgrade head
backend/.venv/Scripts/uvicorn app.main:app --app-dir backend --reload
```

API endpoints:

- `GET /api/health` — process health check.
- `GET /api/health/ready` — database readiness check.
- `GET /api/products` — published products, searchable by `q` and `category`.

Product write endpoints are not exposed yet. They require real admin authentication and server-side authorization before enabling catalog writes.

## Deployment targets

- **Vercel:** deploy the repository root for the Vite frontend. `vercel.json` configures the SPA route fallback.
- **Render:** `render.yaml` defines the FastAPI service, migration, and health check.
- **Supabase:** set `DATABASE_URL` in Render to the Supabase PostgreSQL URI with SSL enabled. The backend accepts both `postgresql://` and `postgresql+psycopg://` URLs.
- **Cloudinary:** set `CLOUDINARY_URL` in Render secrets. Never commit service credentials.
- **GitHub:** connect this repository as the source for Vercel and Render deployments.

Set `FRONTEND_ORIGINS` in Render to the exact Vercel origin(s), comma-separated. Add local frontend settings from `.env.example` if needed.

Deployment cannot be completed without access to the relevant platform projects and environment secrets. No secrets or platform identifiers are stored in this repository.
