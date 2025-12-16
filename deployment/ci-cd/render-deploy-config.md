# Render Deployment Guide

This project has three services:

1. Client (React + Vite)
2. Server (Node.js + Express)
3. AI Service (FastAPI + Uvicorn)
4. Optional MongoDB (Atlas or Render)

## 1. MongoDB

- Recommended: **MongoDB Atlas**
- Create a cluster and get a connection string like:

  `mongodb+srv://user:password@cluster0.xxxx.mongodb.net/ai_mental_health`

- Put this URI into the `MONGODB_URI` environment variable for the server service.

## 2. Server Service (Node.js)

- Create a **Web Service** on Render.
- Connect your GitHub repo.
- Root directory: `/server`
- Build command: `npm install`
- Start command: `npm start`
- Set environment variables:
  - `PORT=4000`
  - `MONGODB_URI=<your Mongo URI>`
  - `JWT_SECRET=<your secret>`
  - `AI_SERVICE_URL=<public URL of AI service>`
  - `CORS_ORIGIN=<URL of client>`

## 3. AI Service (FastAPI)

- Create another **Web Service**.
- Root directory: `/ai-service`
- Build command:

  ```bash
  pip install -r requirements.txt
  ```

- Start command:

  ```bash
  uvicorn app.main:app --host 0.0.0.0 --port 5000
  ```

- Environment (optional):
  - `AI_SERVICE_PORT=5000`
  - `LOG_LEVEL=info`

## 4. Client (React + Vite)

- Create a **Static Site** (or Web Service).
- Root directory: `/client`
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- In `.env` or vite.config, configure:
  - `VITE_API_BASE_URL=<Render server URL>/api`

## 5. Custom Domain (optional)

Point your domain to the client service.

The client will call the server and AI service via their public URLs.
