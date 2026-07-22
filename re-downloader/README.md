# re. downloader

Produk SaaS downloader konten sosial media (Instagram, TikTok, YouTube, Facebook, X) — frontend Next.js + backend FastAPI.

## Struktur

```
frontend/   Next.js 14 (App Router, TypeScript, Tailwind) → deploy ke Vercel
backend/    FastAPI + yt-dlp                              → deploy ke Render
```

## Yang sudah dikerjakan

**Frontend**
- Semua halaman wajib: Home, Downloader, Blog (+3 artikel contoh), FAQ, About, Contact, Privacy Policy, Terms, Disclaimer, Cookie Policy, DMCA, 404
- Dark/light mode (tanpa flash), skeleton loading, animasi halus, komponen reusable
- SEO: metadata per halaman, `sitemap.xml`, `robots.txt`, JSON-LD (WebApplication/Article/FAQPage), OG & Twitter card
- Placeholder AdSense/GA4/GTM/Search Console/Clarity — aktif otomatis begitu env var diisi, tidak me-render apa pun (dan tidak memperlambat situs) selama masih kosong
- Header keamanan dasar (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)

**Backend**
- Whitelist domain platform → mencegah SSRF (celah di versi awal: `yt-dlp` bisa dipicu ke URL mana pun, termasuk alamat internal server)
- Validasi tambahan: hostname tidak boleh mengarah ke IP privat/loopback/link-local
- CORS dibatasi ke domain frontend yang kamu tentukan (bukan `*` lagi)
- Rate limiting per-IP (`slowapi`) untuk `/api/download` dan `/api/stream`, terpisah karena pola pemakaiannya beda
- Link CDN asli **tidak** langsung diekspos ke browser — dibungkus token HMAC bertanda tangan (`/api/stream?token=...`) yang kedaluwarsa dalam 15 menit, lalu backend yang mem-proxy/stream byte-nya. Ini mengatasi masalah link yt-dlp yang sering expired dalam hitungan menit, dan sekaligus mencegah endpoint stream disalahgunakan sebagai open proxy
- Timeout & batas ukuran stream untuk mencegah request menggantung/menghabiskan bandwidth
- Konfigurasi `render.yaml` + `Procfile` siap pakai

## Menjalankan lokal

**Backend**
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # lalu isi SECRET_KEY & CORS_ORIGINS
uvicorn app.main:app --reload --port 8000
```

**Frontend**
```bash
cd frontend
npm install
cp .env.example .env.local   # isi NEXT_PUBLIC_API_BASE=http://localhost:8000
npm run dev
```

## Deploy

**Backend → Render**
1. Push folder `backend/` ke repo GitHub.
2. Render → New → Blueprint → pilih repo (akan otomatis membaca `render.yaml`), atau buat manual: Web Service, root directory `backend`, build command `pip install -r requirements.txt`, start command `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
3. Isi environment variable sesuai `.env.example` — jangan lupa `SECRET_KEY` acak dan `CORS_ORIGINS` sesuai domain Vercel kamu nanti.

**Frontend → Vercel**
1. Push folder `frontend/` ke repo GitHub (atau repo yang sama, set root directory ke `frontend`).
2. Import project di Vercel.
3. Isi environment variable: `NEXT_PUBLIC_API_BASE` (URL Render kamu), `NEXT_PUBLIC_SITE_URL`, lalu placeholder AdSense/GA/GTM/Clarity/GSC kalau sudah punya.
4. Deploy.
5. Setelah dapat URL Vercel, update `CORS_ORIGINS` di Render supaya sama persis dengan domain ini.

## Status pengujian

Sudah diverifikasi jalan di sandbox ini:
- ✅ `npm run build` (frontend) — berhasil, 19 halaman ter-generate (static/SSG), first load JS ~87–105kB
- ✅ Semua route di-smoke-test di mode production (`npm run start`) — semuanya 200, halaman tidak dikenal → 404
- ✅ `sitemap.xml` & meta tag ter-generate dengan benar
- ✅ Backend: whitelist domain menolak URL non-platform, token stream palsu/di-tampering ditolak, rate limiting memblokir request ke-4+ setelah limit tercapai
- ✅ Unit test manual untuk signed token (round-trip & tamper detection) dan logika pemilihan format

Belum bisa diuji di sini (keterbatasan jaringan sandbox — domain seperti instagram.com/tiktok.com/youtube.com tidak bisa diakses dari container ini):
- ⚠️ Ekstraksi `yt-dlp` terhadap link sungguhan dari Instagram/TikTok/YouTube/Facebook/X — **wajib kamu tes manual** setelah deploy ke Render, sebelum mengumumkan produk ke publik
- ⚠️ Endpoint `/api/stream` belum pernah proxy file sungguhan (logikanya sudah benar secara kode, tapi belum ada percobaan streaming nyata)

## Yang masih perlu kamu lakukan sebelum go-live

- Ganti placeholder di `.env` (kedua sisi) dengan nilai asli
- Daftar Google Search Console, submit `sitemap.xml`, isi `NEXT_PUBLIC_GSC_VERIFICATION`
- Ajukan akun Google AdSense — situs dengan konten legal/edukatif (blog + halaman legal lengkap) yang sudah ada di project ini akan membantu proses review
- Tambahkan file `public/og-image.png`, `public/favicon.ico`, `public/apple-touch-icon.png` (belum ada — perlu didesain)
- Review ulang teks legal (Privacy/Terms/Disclaimer/DMCA) bersama penasihat hukum sebelum publikasi resmi, terutama terkait kebijakan AdSense soal konten yang berpotensi melanggar hak cipta pihak ketiga
- Pertimbangkan menambah Redis/cache untuk `/api/download` bila trafik mulai tinggi (saat ini setiap request selalu memanggil yt-dlp langsung)
