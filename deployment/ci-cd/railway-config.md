# Railway Deployment Guide

We deploy three services and use MongoDB (either Railway plugin or Atlas).

## 1. MongoDB

- Option A: Railway Mongo plugin  
- Option B: MongoDB Atlas

Get a URI, and set it as `MONGODB_URI` in the **server** service.

## 2. Server (Node.js)

- New Project → **Service** → Deploy from GitHub.
- Root directory: `server`
- Install command: `npm install`
- Start command: `npm start`
- Env vars:
  - `PORT=4000`
  - `NODE_ENV=production`
  - `MONGODB_URI=...`
  - `JWT_SECRET=...`
  - `AI_SERVICE_URL=http://<ai-service-host>:5000` (or public URL)
  - `CORS_ORIGIN=https://<client-domain>`

## 3. AI Service (FastAPI)

- Another service from same repo.
- Root: `ai-service`
- Install command:

  ```bash
  pip install -r requirements.txt
  ```

- Start command:

  ```bash
  uvicorn app.main:app --host 0.0.0.0 --port 5000
  ```

- Railway will expose a public URL; use it in `AI_SERVICE_URL` on server.

## 4. Client (React + Vite)

- Another service.
- Root: `client`
- Install: `npm install`
- Start (for static hosting):
  - Either use Railway Nixpacks to run `npm run build` and serve with `npm install -g serve && serve -s dist`
  - Or export as static assets and host externally.
- Configure `VITE_API_BASE_URL` to point to your server service URL:
  - `https://<server-up-id>.up.railway.app/api`.

## 5. Environment Sync

Make sure:
- Client knows `VITE_API_BASE_URL`.
- Server knows `MONGODB_URI`, `JWT_SECRET`, `AI_SERVICE_URL`, `CORS_ORIGIN`.
- AI Service uses default env or has `LOG_LEVEL` etc.
