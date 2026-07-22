@echo off
cd /d "%~dp0"
echo ============================================
echo   RE-DOWNLOADER - Menjalankan Backend ^& Frontend
echo ============================================
echo.
echo Akan dibuka 2 jendela terminal:
echo  1. Backend  (http://localhost:8000)
echo  2. Frontend (http://localhost:3000)
echo.
echo JANGAN TUTUP kedua jendela itu selama testing.
echo Browser akan otomatis terbuka setelah frontend siap.
echo.
pause

start "RE-DOWNLOADER BACKEND" cmd /k "cd /d "%~dp0backend" && START-BACKEND.bat"
timeout /t 3 >nul
start "RE-DOWNLOADER FRONTEND" cmd /k "cd /d "%~dp0frontend" && START-FRONTEND.bat"
