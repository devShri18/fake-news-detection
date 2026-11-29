@echo off
echo ====================================================
echo Launching Fake News Detection System
echo ====================================================
cd /d "%~dp0"

echo [1/2] Launching Backend Server in new window...
start "Fake News Detector - Backend API" cmd /k "call backend\venv\Scripts\activate.bat && python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload"

echo [2/2] Launching Frontend Server in new window...
start "Fake News Detector - React Frontend" cmd /k "cd frontend && npm run dev"

echo Waiting for servers to initialize...
timeout /t 4 /nobreak > nul

echo Opening browser at http://localhost:5173...
start http://localhost:5173
echo.
echo Application running!
echo Backend Swagger API: http://127.0.0.1:8000/api/docs
echo Frontend Web App:   http://localhost:5173
echo ====================================================

