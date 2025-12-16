#!/usr/bin/env bash
# scripts/start_dev_all.sh

# Make sure you ran:
#   npm install   in client/ and server/
#   pip install -r requirements.txt in ai-service/

set -e

echo "Starting server (Node) on port 4000..."
(
  cd server
  npm run dev
) &

SERVER_PID=$!

echo "Starting AI service (FastAPI) on port 5000..."
(
  cd ai-service
  uvicorn app.main:app --host 0.0.0.0 --port 5000 --reload
) &

AI_PID=$!

echo "Starting client (Vite) on port 5173..."
(
  cd client
  npm run dev -- --host 0.0.0.0 --port 5173
) &

CLIENT_PID=$!

echo "PIDs -> server: $SERVER_PID | ai-service: $AI_PID | client: $CLIENT_PID"
echo "Press Ctrl+C to stop all."

trap "echo 'Stopping...'; kill $SERVER_PID $AI_PID $CLIENT_PID" INT
wait
