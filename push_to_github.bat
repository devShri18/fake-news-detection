@echo off
setlocal enabledelayedexpansion

echo ================================================================
echo           FAKE NEWS DETECTION - GITHUB PUSH HELPER
echo ================================================================
echo.
echo Make sure you have created an EMPTY repository on GitHub first!
echo (Step: Go to https://github.com/new and create a new repository)
echo.
set /p REPO_URL="Paste your GitHub Repository URL here: "

if "%REPO_URL%"=="" (
    echo [ERROR] No repository URL provided. Aborting.
    pause
    exit /b
)

echo.
echo [1/4] Staging any remaining files...
git add .

echo [2/4] Verifying commit...
git commit -m "Complete Fake News Detection System with NLP, ML, and React UI" >nul 2>&1

echo [3/4] Configuring remote repository...
git remote remove origin >nul 2>&1
git remote add origin %REPO_URL%
git branch -M main

echo [4/4] Pushing code to GitHub...
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ================================================================
    echo [SUCCESS] Your project is now live on GitHub!
    echo Your repository URL: %REPO_URL%
    echo You can share this link with your college professors/evaluators!
    echo ================================================================
) else (
    echo.
    echo [NOTE] If you saw an authentication prompt, please sign in to GitHub.
    echo If pushing failed, verify that your repository URL is correct
    echo and that you have permissions on the GitHub repository.
)

echo.
pause
