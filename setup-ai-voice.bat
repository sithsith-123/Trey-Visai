@echo off
cd /d "%~dp0"
title Trey Visai - AI voice setup
echo ============================================
echo   Trey Visai - ElevenLabs AI voice setup
echo ============================================
echo.
where npx >nul 2>nul || (echo Node.js is not installed. Install it from https://nodejs.org (LTS), then run this file again. & pause & exit /b)
echo Step 1/3: Log in to Supabase (a browser window will open)...
call npx --yes supabase login || (echo Login failed. & pause & exit /b)
echo.
echo Step 2/3: Paste your NEW ElevenLabs API key and press Enter.
echo (It is sent only to your Supabase project as a secret.)
set /p ELKEY=ElevenLabs key: 
if "%ELKEY%"=="" (echo No key entered. & pause & exit /b)
call npx --yes supabase secrets set ELEVENLABS_API_KEY=%ELKEY% --project-ref mbcnsobpnelcnxdxyuwl || (echo Could not save the secret. & pause & exit /b)
set ELKEY=
cls
echo Step 3/3: Deploying the "tts" function...
call npx --yes supabase functions deploy tts --project-ref mbcnsobpnelcnxdxyuwl --no-verify-jwt --use-api || (echo Deploy failed. Send a screenshot of this window. & pause & exit /b)
echo.
echo DONE! Open the site with start-site.bat, switch to English, start an interview and pick an AI voice.
pause
