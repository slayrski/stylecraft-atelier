@echo off
title StyleCraft Atelier - Clothing Store Management
cls
echo ==============================================================
echo       STYLECRAFT ATELIER - CLOTHING STORE MANAGEMENT
echo                Course: CSE326 Internet Programming
echo ==============================================================
echo.
echo Starting backend server on http://localhost:3000 ...
echo Database: data\store.json
echo.
echo Admin Login:
echo   Username: admin
echo   Password: admin123
echo ==============================================================
echo.

start "" "http://localhost:3000"
node server.js
pause
