@echo off
echo ========================================
echo   AURA Perfume Site - Auto Setup
echo ========================================
echo.

echo [1/4] Cleaning old files...
if exist node_modules (
    echo Removing old node_modules...
    rmdir /s /q node_modules
)
if exist .vite (
    rmdir /s /q .vite
)
if exist dist (
    rmdir /s /q dist
)

echo.
echo [2/4] Installing dependencies...
npm install

echo.
echo [3/4] Starting development server...
echo.
echo ========================================
echo   Site will open at: http://localhost:5173
echo ========================================
echo.

npm run dev
