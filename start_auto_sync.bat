@echo off
title Portfolio Auto-Sync (Git + GitHub Pages)
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File ".\scripts\deploy-sync.ps1"
pause
