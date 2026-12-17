@echo off
cd /d "%~dp0"
title Trey Visai - local server (keep open)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
if errorlevel 1 pause
