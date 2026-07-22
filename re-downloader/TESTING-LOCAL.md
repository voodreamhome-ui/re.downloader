# Testing di Localhost

## Cara Paling Gampang (Windows / Laragon) — Tinggal Klik

1. Pastikan **Node.js** dan **Python** sudah terinstall di komputer kamu.
   - Cek dengan buka Command Prompt / Terminal Laragon, ketik `node -v` dan `python --version`.
   - Kalau belum ada: Node.js → https://nodejs.org (pilih versi LTS), Python → https://www.python.org/downloads/ (saat install, **centang "Add Python to PATH"**).
2. Double-click file **`JALANKAN-INI.bat`** di folder ini.
3. Akan terbuka 2 jendela hitam (terminal) — biarkan tetap terbuka, itu server backend & frontend yang sedang jalan.
4. Tunggu sampai muncul tulisan "Ready" di jendela frontend (run pertama bisa 2-5 menit karena install dependency dulu).
5. Browser otomatis kebuka ke `http://localhost:3000`. Kalau tidak otomatis, buka manual.
6. Selesai testing? Tutup kedua jendela terminal itu untuk mematikan server.

Kalau ada tulisan merah "ERROR" di salah satu jendela, screenshot dan kirim ke saya.

---

## Cara Manual (kalau .bat tidak mau jalan / mau lebih paham)

## 1. Backend (FastAPI)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# .env default sudah include http://localhost:3000 di CORS_ORIGINS, tidak perlu diubah untuk testing lokal.
# SECRET_KEY boleh dibiarkan default untuk testing lokal (jangan dipakai di production).

uvicorn app.main:app --reload --port 8000
```

Cek jalan: buka http://localhost:8000/ → harus muncul `{"status":"ok","service":"re-downloader-api"}`
Dokumentasi interaktif: http://localhost:8000/docs (hanya aktif karena `ENVIRONMENT` default bukan `production`)

## 2. Frontend (Next.js)

Buka terminal baru:

```bash
cd frontend
npm install

cp .env.example .env.local
```

Edit `.env.local`, ganti baris pertama jadi:
```
NEXT_PUBLIC_API_BASE=http://localhost:8000
```
(baris lain seperti GA/GTM/AdSense boleh dibiarkan placeholder, tidak dipakai saat dev)

Jalankan:
```bash
npm run dev
```

Buka http://localhost:3000

## 3. Tes alur end-to-end

1. Buka http://localhost:3000/downloader
2. Tempel link publik dari Instagram/TikTok/YouTube/Facebook/X
3. Klik proses → harus muncul daftar format & tombol download
4. Klik salah satu tombol download → cek file benar-benar terunduh

## 4. Hal yang wajib dicek manual (belum bisa divalidasi dari sandbox AI)

- [ ] Link Instagram post/reel publik
- [ ] Link TikTok video
- [ ] Link YouTube video pendek & panjang
- [ ] Link Facebook video
- [ ] Link X/Twitter video
- [ ] Link privat/tidak valid → harus muncul pesan error yang jelas, bukan crash
- [ ] Link dari domain di luar whitelist → harus ditolak dengan pesan "Platform belum didukung"

## Catatan

- `node_modules` dan `.next` sengaja tidak disertakan di paket ini — jalankan `npm install` dulu.
- Kalau port 8000 atau 3000 sudah dipakai proses lain, ganti port lewat flag `--port` (backend) atau `-p` (`npm run dev -- -p 3001`) lalu sesuaikan `NEXT_PUBLIC_API_BASE`.
