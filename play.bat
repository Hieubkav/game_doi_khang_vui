@echo off
title Meme Doi Khang - Local Server
cd /d "%~dp0"
if not exist "node_modules" (
  echo Dang cai dat dependency...
  call npm install
)
start "" "http://localhost:3456"
node local-server.js
pause
