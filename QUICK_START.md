# 🚀 QUICK START GUIDE

## Mulai dalam 5 Menit!

### Prerequisites
- PHP 8.1+ (untuk Laravel)
- Node.js 16+ (untuk npm)
- Composer (untuk Laravel dependencies)

---

## STEP 1: Buka Terminal Pertama (Backend)

```bash
cd c:\laragon\www\project\gym-fitness-api

# Jika pertama kali menjalankan:
composer install
php artisan key:generate
php artisan jwt:secret
php artisan migrate

# Jalankan server
php artisan serve
```

**Output yang diharapkan:**
```
Server running on http://localhost:8000
```

✅ **Backend siap!**

---

## STEP 2: Buka Terminal Kedua (Frontend)

```bash
cd c:\laragon\www\project\modul-3

# Jika pertama kali menjalankan:
npm install

# Jalankan dev server
npm run dev
```

**Output yang diharapkan:**
```
  Local:   http://localhost:5173
```

✅ **Frontend siap!**

---

## STEP 3: Test di Browser

1. **Buka:** http://localhost:5173

2. **Klik "Register"** (tombol di navbar)
   - Isi: Name, Email, Password, Confirm Password
   - Submit
   - Redirect ke login page

3. **Klik "Login"** (atau sudah di login page)
   - Isi: Email & Password yang baru dibuat
   - Submit
   - Redirect ke dashboard & muncul greeting

4. **Lihat Navbar**
   - Sebelum login: "Login" & "Register" buttons
   - Sesudah login: "Halo, [Nama User]!" & "Logout" button

5. **Klik "Logout"**
   - Token dihapus
   - Kembali ke home dengan Login/Register buttons

---

## 🎯 Testing Checklist

Ketika sudah berjalan, pastikan:

- [ ] Register baru berhasil (redirect ke login)
- [ ] Login berhasil (redirect ke dashboard)
- [ ] Nama user tampil di navbar
- [ ] Logout button ada & berfungsi
- [ ] Setelah logout, Login/Register buttons kembali
- [ ] Tidak ada error di browser console (F12)
- [ ] Tidak ada CORS error

---

## 🐛 Common Issues & Quick Fixes

### ❌ "Cannot GET /api/..."
**Fix:** Pastikan Laravel server sedang jalan
```bash
cd gym-fitness-api
php artisan serve
```

### ❌ "CORS Error" di browser
**Fix:** Restart Laravel server
- Tekan Ctrl+C di terminal Laravel
- Jalankan: `php artisan serve`

### ❌ "npm: command not found"
**Fix:** Install Node.js dari https://nodejs.org/

### ❌ Login gagal / 401 Unauthorized
**Fix:** Clear localStorage & login ulang
- Buka DevTools (F12) → Console
- Ketik: `localStorage.clear()`
- Reload halaman & login ulang

### ❌ Halaman blank/tidak load
**Fix:** Pastikan kedua server jalan & dependencies terinstall
```bash
# Terminal 1 (Backend)
php artisan serve

# Terminal 2 (Frontend)
npm run dev
```

---

## 📁 File Penting

```
modul-3/                      Frontend
├── src/
│   ├── index.html           ← Main dashboard
│   ├── pages/login.html     ← Login form
│   ├── pages/register.html  ← Register form
│   └── js/
│       ├── config.js        ← API configuration
│       └── auth.js          ← Auth service

gym-fitness-api/              Backend
├── app/Http/Controllers/AuthController.php  ← Auth logic
└── routes/api.php           ← API endpoints
```

---

## 📚 Dokumentasi Lengkap

- **INTEGRATION_GUIDE.md** - Setup guide detail
- **INTEGRATION_README.md** - Feature overview
- **SETUP_CHECKLIST.md** - Troubleshooting & tips
- **COMPLETION_SUMMARY.md** - Summary pekerjaan selesai

---

## ✨ Itu Saja!

Sistem autentikasi selesai dan siap pakai. Sekarang bisa mulai develop CRUD Management untuk Classes!

**Next step:** CRUD Classes Management
- List, Create, Edit, Delete classes
- Backend endpoints sudah ready
- Tinggal buat frontend

---

Need help? Check dokumentasi files di atas! 📖

Good luck! 🚀
