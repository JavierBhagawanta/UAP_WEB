# 🏋️ JB14 GYM & FITNESS - Frontend + Backend Integration

Ini adalah project Gym & Fitness Management yang menggabungkan frontend (modul-3) dan backend (gym-fitness-api) dengan sistem autentikasi lengkap.

## 📋 Fitur Saat Ini

### ✅ Sudah Selesai
- [x] **Halaman Login** - User dapat login dengan email dan password
- [x] **Halaman Register** - User dapat membuat akun baru
- [x] **Halaman Dashboard/Home** - Landing page dengan authentication-aware UI
- [x] **Logout Button** - User dapat logout dengan aman
- [x] **JWT Authentication** - Sistem keamanan berbasis token
- [x] **Token Manager** - Manajemen token di localStorage
- [x] **Protected Routes** - Beberapa halaman hanya bisa diakses setelah login

### ⏭️ Coming Soon
- [ ] CRUD Management Kelas Gym
- [ ] User Profile Management
- [ ] Class Booking System
- [ ] Schedule Management
- [ ] Member Dashboard

## 🚀 Quick Start

### Requirement
- PHP 8.1+
- Node.js 16+
- Composer
- npm atau yarn

### Setup Backend (Laravel)

```bash
# Navigate ke backend
cd gym-fitness-api

# Install dependencies
composer install

# Setup environment
cp .env.example .env
php artisan key:generate
php artisan jwt:secret

# Run migrations
php artisan migrate

# Start server
php artisan serve
# Server berjalan di http://localhost:8000
```

### Setup Frontend

```bash
# Navigate ke frontend
cd modul-3

# Install dependencies
npm install

# Start development server
npm run dev
# Frontend berjalan di http://localhost:5173
```

## 📁 Struktur File Penting

### Frontend - `modul-3/`
```
src/
├── index.html              # Dashboard/Home (dengan auth UI)
├── js/
│   ├── config.js          # API Configuration & Token Manager
│   └── auth.js            # Authentication Service
├── pages/
│   ├── login.html         # Halaman Login
│   └── register.html      # Halaman Register
└── output.css             # Tailwind CSS
```

### Backend - `gym-fitness-api/`
```
app/
├── Http/
│   └── Controllers/
│       ├── AuthController.php    # Auth logic (login, register, logout)
│       └── ClassGymController.php # Gym classes management
└── Models/
    └── User.php           # User model dengan JWT
routes/
└── api.php               # API endpoints
```

## 🔐 Authentication Flow

### 1. **Register (Pendaftaran)**
```
User Input → Register Form → POST /api/register → Backend Create User → Login Page
```

### 2. **Login**
```
User Input → Login Form → POST /api/login → Backend Return JWT Token → Dashboard
Token disimpan di localStorage
```

### 3. **Protected Request**
```
Setiap request ke API → Include Token di Header → Backend Verify → Response
```

### 4. **Logout**
```
Click Logout → POST /api/logout → Backend Invalidate → Clear Token → Home
```

## 🔗 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|-----------------|
| POST | `/api/register` | Register user baru | ❌ |
| POST | `/api/login` | Login & dapatkan token | ❌ |
| GET | `/api/me` | Get user info | ✅ |
| POST | `/api/logout` | Logout | ✅ |

### Classes (Akan diimplementasikan)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|-----------------|
| GET | `/api/classes` | Get semua classes | ❌ |
| GET | `/api/classes/{id}` | Get detail class | ❌ |
| POST | `/api/classes` | Create class | ✅ |
| PATCH | `/api/classes/{id}` | Update class | ✅ |
| DELETE | `/api/classes/{id}` | Delete class | ✅ |

## 💾 Technology Stack

### Frontend
- **HTML5** - Markup
- **CSS3 + Tailwind** - Styling
- **JavaScript (ES6+)** - Logic
- **Vite** - Build tool & Dev server
- **LocalStorage API** - Token persistence

### Backend
- **Laravel 11** - Framework
- **PHP 8.1+** - Language
- **PostgreSQL/MySQL** - Database
- **JWT (php-open-source-saver/jwt-auth)** - Authentication
- **Eloquent ORM** - Database

## 🧪 Testing API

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

Response:
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "token_type": "bearer"
}
```

### 3. Get Current User (gunakan token dari login)
```bash
curl -X GET http://localhost:8000/api/me \
  -H "Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc..."
```

## ⚙️ Configuration

### API Base URL
Ubah di `modul-3/src/js/config.js`:
```javascript
const API_BASE_URL = 'http://localhost:8000/api';
```

### CORS Settings
Backend sudah dikonfigurasi untuk accept requests dari frontend. Jika ada CORS error, pastikan:
1. Laravel CORS package terinstall
2. `config/cors.php` sudah dikonfigurasi
3. Frontend URL ada di `allowed_origins`

## 🐛 Troubleshooting

### CORS Error
```
Access to XMLHttpRequest at 'http://localhost:8000/api/...' 
from origin 'http://localhost:5173' has been blocked
```
**Solution:** Enable CORS di backend (sudah dilakukan di AppServiceProvider)

### Token Invalid / 401 Unauthorized
- Clear localStorage: `localStorage.clear()`
- Login kembali
- Pastikan JWT_SECRET ada di `.env`

### API Endpoint Not Found (404)
- Pastikan Laravel server berjalan di port 8000
- Check routes di `routes/api.php`
- Pastikan URL endpoint benar

### Database Connection Error
- Setup `.env` file dengan database credentials
- Run migrations: `php artisan migrate`
- Pastikan database sudah dibuat

## 📝 Login Credentials untuk Testing

Setelah register, gunakan email dan password yang sama untuk login.

Contoh:
```
Email: test@example.com
Password: password123
```

## 🔄 Development Workflow

1. **Update Frontend:**
   ```bash
   cd modul-3
   npm run dev
   # Edit files, browser auto-reload
   ```

2. **Update Backend:**
   ```bash
   cd gym-fitness-api
   php artisan serve
   # Edit files, restart jika perlu
   ```

3. **Test Integration:**
   - Open http://localhost:5173 di browser
   - Test login/register/logout
   - Check console untuk error messages

## 📞 Support

Untuk pertanyaan atau bug report, silakan buat issue atau hubungi tim development.

---

**Created:** December 24, 2025  
**Last Updated:** December 24, 2025  
**Status:** 🟢 Active Development
