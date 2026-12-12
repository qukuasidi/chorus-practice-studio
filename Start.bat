@echo off
setlocal
cd /d "%~dp0"
if exist "runtime\node.exe" (
  "runtime\node.exe" serve.mjs --open
  exit /b
)
where node >nul 2>&1 && (node serve.mjs --open & exit /b)
where python >nul 2>&1 && (python local.py --open & exit /b)
start "" "index.html"
