@echo off
title Aaranya Crafts preview
start "" http://localhost:8080
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\preview-server.ps1" -Port 8080
