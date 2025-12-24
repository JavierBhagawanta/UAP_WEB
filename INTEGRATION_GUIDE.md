# INTEGRASI FRONTEND - BACKEND SETUP GUIDE

## 📁 Struktur Project

```
modul-3/ (Frontend - SPA dengan Vite)
├── src/
│   ├── index.html (Dashboard/Home)
│   ├── js/
│   │   ├── config.js (API Configuration & Token Manager)
│   │   └── auth.js (Authentication Service)
│   ├── pages/
│   │   ├── login.html
│   │   └── register.html
│   └── output.css (Tailwind CSS)

gym-fitness-api/ (Backend - Laravel dengan JWT)
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       ├── AuthController.php
│   │       └── ClassGymController.php
│   └── Models/
│       └── User.php
└── routes/
    └── api.php
```

## 🚀 Setup Backend (Laravel)

### 1. Pastikan ENV sudah benar
Edit `.env`:
```env
APP_URL=http://localhost:8000
JWT_SECRET=your-secret-key-here
```

### 2. Install dependencies
```bash
cd gym-fitness-api
composer install
php artisan key:generate
php artisan jwt:secret
```

### 3. Jalankan migrations
```bash
php artisan migrate
```

### 4. Enable CORS
Edit `app/Providers/AppServiceProvider.php` atau buat middleware CORS:

```php
// Jika belum ada, tambahkan di composer.json:
// "fruitcake/laravel-cors": "^2.0"

// config/cors.php
return [
    'paths' => ['api/*'],
    'allowed_methods' => ['*'],
    'allowed_origins' => ['http://localhost:5173', 'http://127.0.0.1:5173'],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,
];
```

### 5. Jalankan server Laravel
```bash
php artisan serve
# Server berjalan di http://localhost:8000
```

## 🎨 Setup Frontend (Vue/JavaScript)

### 1. Install dependencies
```bash
cd modul-3
npm install
```

### 2. Setup Environment
Buat file `.env` di root modul-3:
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

### 3. Update config.js
Pastikan `src/js/config.js` menggunakan environment variable:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
```

### 4. Jalankan development server
```bash
npm run dev
# Frontend berjalan di http://localhost:5173
```

## 🔐 Sistem Autentikasi

### Flow Login:
1. User input email & password di `login.html`
2. Frontend kirim request ke `POST /api/login`
3. Backend kembalikan `access_token` (JWT)
4. Frontend simpan token di `localStorage`
5. Redirect ke dashboard

### Flow Register:
1. User input data di `register.html`
2. Frontend kirim request ke `POST /api/register`
3. Backend validasi & buat user baru
4. Redirect ke login page

### Flow Logout:
1. User klik tombol Logout
2. Frontend kirim request ke `POST /api/logout` dengan token
3. Backend invalidate token
4. Frontend hapus token dari localStorage
5. Redirect ke home page

### Protected Routes:
Token otomatis ditambahkan ke header setiap request:
```javascript
Authorization: Bearer <token>
```

## 📝 API Endpoints

### Authentication
- `POST /api/register` - Register user baru
- `POST /api/login` - Login & dapatkan token
- `GET /api/me` - Get current user data (require auth)
- `POST /api/logout` - Logout (require auth)

### Classes (untuk CRUD nanti)
- `GET /api/classes` - Get semua classes
- `GET /api/classes/{id}` - Get detail class
- `POST /api/classes` - Create class (require auth)
- `PATCH /api/classes/{id}` - Update class (require auth)
- `DELETE /api/classes/{id}` - Delete class (require auth)

## 🧪 Testing

### 1. Register
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 3. Get Current User (dengan token)
```bash
curl -X GET http://localhost:8000/api/me \
  -H "Authorization: Bearer <your_token_here>"
```

## 🐛 Troubleshooting

### CORS Error
- Pastikan CORS middleware sudah enable
- Pastikan origin frontend ada di allowed_origins
- Restart Laravel server

### Token Invalid
- Clear localStorage: `localStorage.clear()`
- Login kembali
- Pastikan JWT_SECRET sama di .env

### 401 Unauthorized
- Token mungkin expired, perlu login ulang
- Token tidak dikirim di header, cek `config.js`

## 📦 Dependencies yang diperlukan

### Backend (Laravel)
- `php-open-source-saver/jwt-auth` - JWT Authentication
- `fruitcake/laravel-cors` - CORS Support

### Frontend (JavaScript/Vue)
- Sudah built-in dengan vanilla JavaScript
- Optional: Bisa pakai Vue 3 atau framework lain nanti

## 🎯 Next Steps

Setelah autentikasi selesai, buat:
1. ✅ Login Page - DONE
2. ✅ Register Page - DONE
3. ✅ Logout Button - DONE
4. ⏭️ CRUD Classes Management Page
5. ⏭️ User Profile Page
6. ⏭️ Class Booking System

---

**Created:** December 24, 2025
**Last Updated:** December 24, 2025
