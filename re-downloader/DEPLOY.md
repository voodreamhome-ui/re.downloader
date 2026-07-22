# Deploy: GitHub → Vercel (frontend) + Render (backend)

Project ini 1 repo isi 2 folder (`frontend/` dan `backend/`) — dideploy ke 2 tempat berbeda karena beda teknologi (Next.js vs Python).

## 1. Push ke GitHub

```bash
cd re-downloader
git init
git add -A
git commit -m "Initial commit"
```

Buat repo baru di https://github.com/new (jangan centang "Add README", biar tidak konflik), lalu:

```bash
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

## 2. Deploy Backend ke Render

1. Buka https://render.com → **New +** → **Blueprint**
2. Connect ke repo GitHub kamu → Render otomatis baca `backend/render.yaml`
3. Kalau blueprint tidak terdeteksi otomatis, buat manual:
   - **New +** → **Web Service**
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Environment variables (isi di dashboard Render, bagian **Environment**):
   - `SECRET_KEY` → generate random, misal: `openssl rand -hex 32` (atau biarkan Render generate otomatis kalau pakai Blueprint)
   - `CORS_ORIGINS` → isi sementara `http://localhost:3000` dulu, nanti diupdate lagi di step 4
   - `ENVIRONMENT` → `production`
5. Deploy, tunggu selesai, catat URL yang didapat, contoh: `https://re-downloader-api.onrender.com`
6. Tes: buka `https://<url-render-kamu>/` di browser, harus muncul `{"status":"ok",...}`

⚠️ Free tier Render akan "sleep" kalau tidak ada traffic — request pertama setelah idle bisa lambat (~30-50 detik). Ini normal untuk plan gratis.

## 3. Deploy Frontend ke Vercel

1. Buka https://vercel.com/new → import repo GitHub yang sama
2. Saat konfigurasi project:
   - **Root Directory** → klik "Edit", pilih `frontend`
   - Framework Preset → otomatis terdeteksi "Next.js"
3. Isi Environment Variables:
   - `NEXT_PUBLIC_API_BASE` → URL Render dari step 2 (contoh: `https://re-downloader-api.onrender.com`), **tanpa trailing slash**
   - `NEXT_PUBLIC_SITE_URL` → biarkan default dulu, atau isi domain final kalau sudah ada
   - (opsional, boleh dikosongi dulu) `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_ADSENSE_CLIENT`, `NEXT_PUBLIC_CLARITY_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`
4. Klik **Deploy**, tunggu build selesai
5. Setelah dapat URL Vercel (contoh: `https://re-downloader.vercel.app`), **balik ke Render** → Environment → update `CORS_ORIGINS` jadi include URL Vercel ini, contoh:
   ```
   https://re-downloader.vercel.app,http://localhost:3000
   ```
   Save → Render akan otomatis redeploy backend dengan CORS yang benar.

## 4. Tes end-to-end di production

1. Buka URL Vercel kamu di browser
2. Ke halaman `/downloader`
3. Tempel link publik Instagram/TikTok/YouTube
4. Kalau muncul error CORS di console browser (F12) → berarti step 3.5 di atas (update `CORS_ORIGINS`) belum kesave dengan benar, cek lagi domainnya persis sama (termasuk `https://`, tanpa trailing slash)
5. Kalau muncul error 400/422/500 dari API → itu wajar untuk dicek satu-satu (lihat pesan errornya), karena ekstraksi `yt-dlp` terhadap link asli belum pernah dites sebelum ini (baca bagian "Belum bisa diuji" di README.md)

## Checklist Ringkas

- [ ] Push ke GitHub berhasil, tidak ada `node_modules`/`.env` ikut ke-commit
- [ ] Backend Render jalan, `GET /` return `{"status":"ok"}`
- [ ] Frontend Vercel jalan, halaman utama & `/downloader` bisa dibuka
- [ ] `CORS_ORIGINS` di Render sudah include domain Vercel yang benar
- [ ] Tes 1 link asli tiap platform (Instagram/TikTok/YouTube/Facebook/X) di production
