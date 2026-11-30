@echo off
chcp 65001 >nul
title Szkander Event Management - EXE készítés
where node >nul 2>nul
if errorlevel 1 (
 echo A Node.js LTS szükséges a Windows EXE elkészítéséhez: https://nodejs.org
 pause
 exit /b 1
)
echo Fejlesztői csomagok telepítése...
call npm install
if errorlevel 1 (echo Hiba az npm install során.& pause & exit /b 1)
echo Hordozható Windows EXE készítése...
call npm run build:windows
if errorlevel 1 (echo Nem sikerült az EXE készítése.& pause & exit /b 1)
echo Kész! Az EXE a dist mappában található.
pause
