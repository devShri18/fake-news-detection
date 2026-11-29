@echo off
echo ====================================================
echo Running Automated Backend & ML Pytest Suite
echo ====================================================
cd /d "%~dp0"
call backend\venv\Scripts\pytest backend\tests -v
pause

