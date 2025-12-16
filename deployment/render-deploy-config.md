# Deployment Guide: Render & Railway

This guide explains how to deploy the **AI Mental Health Platform** to cloud providers like Render or Railway.

## 1. Prerequisites
- GitHub repository with this project code.
- Accounts on Render.com or Railway.app.
- MongoDB Atlas cluster (free tier is fine).

## 2. Deploying on Render.com

### Service A: Node.js Backend (Web Service)
1.  **New Web Service** -> Connect to GitHub repo.
2.  **Root Directory:** `server`
3.  **Build Command:** `npm install`
4.  **Start Command:** `npm start`
5.  **Environment Variables:**
    *   `NODE_ENV`: `production`
    *   `MONGODB_URI`: `mongodb+srv://<user>:<password>@cluster.mongodb.net/dbname`
    *   `JWT_SECRET`: (Generate a secure random string)
    *   `AI_SERVICE_URL`: (The URL of Service C, e.g., `https://ai-service.onrender.com`)
    *   `CORS_ORIGIN`: (The URL of Service B, e.g., `https://client.onrender.com`)

### Service B: React Client (Static Site or Web Service)
1.  **New Static Site** (Simpler) or Web Service.
    *   **Root Directory:** `client`
    *   **Build Command:** `npm run build`
    *   **Publish Directory:** `dist`
2.  **Environment Variables:**
    *   `VITE_API_BASE_URL`: (The URL of Service A, e.g., `https://server-api.onrender.com/api`)

### Service C: AI Service (Web Service)
1.  **New Web Service** -> Connect to GitHub repo.
2.  **Root Directory:** `ai-service`
3.  **Environment:** `Python 3`
4.  **Build Command:** `pip install -r requirements.txt`
5.  **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
6.  **Environment Variables:**
    *   `PYTHON_VERSION`: `3.9.0`

## 3. Database (MongoDB Atlas)
1.  Create a cluster on MongoDB Atlas.
2.  Create a Database User.
3.  Whitelist IP `0.0.0.0/0` (for simplicity) or configured cloud provider IPs.
4.  Get Connection String and paste into Service A's `MONGODB_URI`.

## 4. Verification
1.  Open the Client URL.
2.  Register a new user (hits Service A + MongoDB).
3.  Send a chat message (hits Service A -> Service C -> AI Model).
