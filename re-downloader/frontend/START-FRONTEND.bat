@echo off
cd /d "%~dp0"
echo ============================================
echo   RE-DOWNLOADER FRONTEND - Setup ^& Jalankan
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js tidak ditemukan.
    echo Kalau pakai Laragon, aktifkan Node.js lewat menu Laragon,
    echo atau install manual dari https://nodejs.org/ ^(pilih versi LTS^).
    pause
    exit /b 1
)

if not exist node_modules (
    echo [1/3] Install dependency ^(bisa beberapa menit di run pertama^)...
    call npm install
) else (
    echo [1/3] node_modules sudah ada, lewati.
)

if not exist .env.local (
    echo [2/3] Membuat file .env.local dari template...
    copy .env.example .env.local >nul
    powershell -Command "(Get-Content .env.local) -replace 'NEXT_PUBLIC_API_BASE=.*', 'NEXT_PUBLIC_API_BASE=http://localhost:8000' | Set-Content .env.local"
) else (
    echo [2/3] File .env.local sudah ada, lewati.
)

echo [3/3] Menjalankan server frontend...
echo.
echo ============================================
echo   Frontend akan jalan di http://localhost:3000
echo   Browser akan terbuka otomatis dalam beberapa detik.
echo   JANGAN TUTUP jendela ini selama testing.
echo ============================================
echo.

start "" /b cmd /c "timeout /t 6 >nul && start http://localhost:3000"
call npm run dev
pause
