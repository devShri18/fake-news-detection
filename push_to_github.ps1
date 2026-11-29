Write-Host "================================================================" -ForegroundColor Cyan
Write-Host "          FAKE NEWS DETECTION - GITHUB PUSH HELPER              " -ForegroundColor Cyan
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Make sure you have created an EMPTY repository on GitHub first!" -ForegroundColor Yellow
Write-Host "(Go to https://github.com/new and create a new repository)" -ForegroundColor Yellow
Write-Host ""

$RepoUrl = Read-Host "Paste your GitHub Repository URL here"

if ([string]::IsNullOrWhiteSpace($RepoUrl)) {
    Write-Host "[ERROR] No repository URL provided. Aborting." -ForegroundColor Red
    pause
    exit
}

Write-Host "`n[1/4] Staging files..." -ForegroundColor Gray
git add .

Write-Host "[2/4] Verifying commit..." -ForegroundColor Gray
git commit -m "Complete Fake News Detection System with NLP, ML, and React UI" 2>$null

Write-Host "[3/4] Configuring remote origin..." -ForegroundColor Gray
git remote remove origin 2>$null
git remote add origin $RepoUrl
git branch -M main

Write-Host "[4/4] Pushing code to GitHub..." -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n================================================================" -ForegroundColor Green
    Write-Host " [SUCCESS] Your project is now live on GitHub!" -ForegroundColor Green
    Write-Host " Repository Link: $RepoUrl" -ForegroundColor White
    Write-Host " Share this link with your college teachers or evaluators!" -ForegroundColor Green
    Write-Host "================================================================" -ForegroundColor Green
} else {
    Write-Host "`n[NOTE] If authentication was required, sign in through your browser prompt." -ForegroundColor Yellow
}

Write-Host ""
pause
