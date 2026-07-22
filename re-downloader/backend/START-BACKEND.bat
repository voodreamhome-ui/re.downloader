@echo off
cd /d "%~dp0"
echo ============================================
echo   RE-DOWNLOADER BACKEND - Setup ^& Jalankan
echo ============================================
echo.

where python >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Python tidak ditemukan.
    echo Install Python dulu dari https://www.python.org/downloads/
    echo Saat install, CENTANG "Add Python to PATH".
    pause
    exit /b 1
)

if not exist venv (
    echo [1/4] Membuat virtual environment...
    python -m venv venv
) else (
    echo [1/4] Virtual environment sudah ada, lewati.
)

echo [2/4] Mengaktifkan virtual environment...
call venv\Scripts\activate.bat

echo [3/4] Install dependency Python ^(bisa beberapa menit di run pertama^)...
pip install -q -r requirements.txt

if not exist .env (
    echo [4/4] Membuat file .env dari template...
    copy .env.example .env >nul
) else (
    echo [4/4] File .env sudah ada, lewati.
)

echo.
echo ============================================
echo   Backend jalan di http://localhost:8000
echo   JANGAN TUTUP jendela ini selama testing.
echo ============================================
echo.
uvicorn app.main:app --reload --port 8000
pause
