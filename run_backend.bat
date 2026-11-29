@echo off
echo ====================================================
echo Starting Fake News Detector Backend API (FastAPI)
echo ====================================================
cd /d "%~dp0"
call backend\venv\Scripts\activate.bat
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
pause

