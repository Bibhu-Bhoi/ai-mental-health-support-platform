# Start Backend
Write-Host "Starting Backend..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev --prefix server"

# Start AI Service
Write-Host "Starting AI Service..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd ai-service; python -m pip install -r requirements.txt; python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 5000"

# Start Frontend
Write-Host "Starting Frontend..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev --prefix client"

Write-Host "All services are launching in separate windows." -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:5173"
Write-Host "Backend: http://localhost:4000"
Write-Host "AI Service: http://localhost:5000"
