# Setup Guide — blog_imp (Laravel API + Next.js UI)

This guide uses a **single parent folder**:
```
blog_imp/
├─ laravel/   (Laravel API)
└─ nex_js/    (Next.js App Router + DaisyUI)
```

> Assumptions: you already downloaded `simple-blog-fullstack.zip` from our previous step and **extracted** it somewhere, giving you a folder that contains:
> - `backend-laravel/` (drop-in Laravel files)
> - `frontend-next/` (ready Next.js app)

Replace `~/Downloads/simple-blog-fullstack` below with the **actual path** where you extracted the zip.

---

## 0) Siapkan folder utama

```bash
# Linux/macOS/Git Bash/WSL
mkdir -p ~/workspace/blog_imp
cd ~/workspace/blog_imp
```

---

## 1) Backend — Laravel (folder: blog_imp/laravel)

```bash
# 1.1 Create Laravel project inside blog_imp/laravel
cd ~/workspace/blog_imp
composer create-project laravel/laravel laravel
cd laravel

# 1.2 Install Sanctum & publish migrations
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"

# 1.3 Copy (drop-in) backend files from the scaffold
#     Ganti PATH di bawah dengan lokasi ekstrak zip kamu
#     Contoh: SRC=~/Downloads/simple-blog-fullstack/backend-laravel
SRC=~/Downloads/simple-blog-fullstack/backend-laravel

# Merge models, controllers, policies, migrations, and routes
rsync -a "$SRC/app/" "./app/"
rsync -a "$SRC/database/" "./database/"
rsync -a "$SRC/routes/" "./routes/"
# (opsional) README
cp -f "$SRC/README.md" ./README_backend.md || true

# 1.4 Pastikan User.php pakai Sanctum (HasApiTokens) dan base Controller punya AuthorizesRequests.
#     (Ini sudah sesuai di scaffold—lewati jika tidak ubah apa-apa)

# 1.5 Konfigurasi .env database seperti biasa lalu migrate
php artisan migrate

# 1.6 CORS: izinkan origin Next.js (http://localhost:3000)
# Edit file config/cors.php -> allowed_origins: ['http://localhost:3000']

# 1.7 Jalankan server API
php artisan serve
# API base: http://localhost:8000/api
```

> Jika project skeleton kamu **tidak** memuat `routes/api.php` otomatis, pindahkan isi rute API ke `routes/web.php` dengan `Route::prefix('api')->middleware('api')` (lihat README utama untuk contohnya).

---

## 2) Frontend — Next.js (folder: blog_imp/nex_js)

```bash
# 2.1 Create folder & copy scaffold
cd ~/workspace/blog_imp
mkdir -p nex_js
cd nex_js

# Copy seluruh isi frontend scaffold
SRC=~/Downloads/simple-blog-fullstack/frontend-next
rsync -a "$SRC/" ./

# 2.2 Env
cp .env.local.example .env.local
# Jika backend jalan di port/host lain, ubah NEXT_PUBLIC_API_BASE di .env.local
# default: NEXT_PUBLIC_API_BASE=http://localhost:8000/api

# 2.3 Install deps & run
npm install
npm run dev
# App: http://localhost:3000
```

---

## 3) Alur Cepat Uji Coba

1. Buka **http://localhost:3000** (Next.js).  
2. **Sign Up** → otomatis login.  
3. Klik **New Post** → buat postingan → redirect ke Home tampil **alert sukses**.  
4. Coba **Edit**/**Delete** dari halaman detail (hanya pemilik yang bisa).  
5. Klik **Logout** di navbar untuk keluar.

---

## Catatan Teknis

- **Auth**: Laravel Sanctum (Personal Access Token) → Bearer token disimpan di `localStorage`.  
- **UI**: DaisyUI + Tailwind. Navbar **dinamis** (Sign In/Up vs New Post/Logout).  
- **Hydration-safe**: Navbar menunggu hydrasi sebelum membaca token untuk hindari mismatch.  
- **Policy**: `PostPolicy` memastikan hanya pemilik post yang boleh edit/delete.  
- **CORS**: gunakan `allowed_origins: ['http://localhost:3000']` dan `supports_credentials: false` (karena Bearer token, bukan cookie).

---

## Variasi Windows PowerShell (jika tidak pakai Git Bash/WSL)
Ganti perintah `rsync` dengan `robocopy`:

```powershell
# 1) Backend copy (PowerShell)
$SRC = "C:\Users\YOU\Downloads\simple-blog-fullstack\backend-laravel"
robocopy "$SRC\app" ".\app" /E
robocopy "$SRC\database" ".\database" /E
robocopy "$SRC\routes" ".\routes" /E

# 2) Frontend copy (PowerShell)
$SRC = "C:\Users\YOU\Downloads\simple-blog-fullstack\frontend-next"
robocopy "$SRC" ".\" /E
```

> Jika `rsync` tidak tersedia di Windows, gunakan **Git Bash** (yang biasanya membawa `rsync`) atau WSL.

---

## Struktur Akhir

```
blog_imp/
├─ laravel/
│  ├─ app/
│  ├─ database/
│  ├─ routes/
│  └─ ...
└─ nex_js/
   ├─ app/
   ├─ components/
   ├─ lib/
   └─ ...
```

Selesai! 🎉
