Write-Host "====================================================" -ForegroundColor Cyan
Write-Host "  Launching Fake News Detection System (NLP & ML)   " -ForegroundColor Cyan
Write-Host "====================================================" -ForegroundColor Cyan

$WorkspaceRoot = $PSScriptRoot

# Start Backend in new process
Write-Host "[1/2] Starting FastAPI Backend on http://127.0.0.1:8000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$WorkspaceRoot'; & 'backend\venv\Scripts\Activate.ps1'; uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload"

# Start Frontend in new process
Write-Host "[2/2] Starting React Vite Frontend on http://localhost:5173..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$WorkspaceRoot\frontend'; npm run dev"

# Wait a brief moment then open browser
Start-Sleep -Seconds 3
Write-Host "`n[SUCCESS] Opening application in browser..." -ForegroundColor Green
Start-Process "http://localhost:5173"

Write-Host "`nAll services launched successfully!" -ForegroundColor Green
Write-Host "Frontend:  http://localhost:5173" -ForegroundColor White
Write-Host "Backend:   http://127.0.0.1:8000" -ForegroundColor White
Write-Host "API Docs:  http://127.0.0.1:8000/api/docs" -ForegroundColor White
Write-Host "====================================================`n" -ForegroundColor Cyan

