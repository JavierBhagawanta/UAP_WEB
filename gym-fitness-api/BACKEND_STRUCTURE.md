# 📋 Dokumentasi Struktur Backend Gym Fitness API

## 📁 Struktur Folder Utama

```
gym-fitness-api/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Controller.php (Base Controller)
│   │   │   ├── AuthController.php
│   │   │   └── ClassGymController.php
│   │   └── Middleware/
│   └── Models/
│       ├── User.php
│       └── ClassGym.php
├── routes/
│   ├── api.php (API Routes - UTAMA)
│   ├── web.php
│   └── console.php
├── database/
│   ├── migrations/
│   │   ├── 0001_01_01_000000_create_users_table.php
│   │   └── 2025_12_18_041301_create_classes_table.php
│   ├── factories/
│   │   └── UserFactory.php
│   └── seeders/
│       └── DatabaseSeeder.php
├── config/
│   ├── app.php
│   ├── auth.php
│   ├── database.php
│   ├── jwt.php
│   └── ... (config lainnya)
├── storage/
├── public/
├── vendor/
├── tests/
├── bootstrap/
├── resources/
├── composer.json
├── package.json
└── README.md
```

---

## 🛣️ API Routes (routes/api.php)

### Endpoint Publik (Tidak memerlukan autentikasi)

#### 1. **GET /api/classes** - Dapatkan Semua Kelas
- **Method**: GET
- **Auth**: Tidak diperlukan
- **Response**: Array dari semua class gym

```json
[
  {
    "id": 1,
    "nama_kelas": "Zumba",
    "deskripsi": "Kelas tari zumba yang fun",
    "jadwal": "Senin, Rabu, Jumat 18:00-19:00",
    "trainer": "Budi Santoso",
    "image_path": "classes/zumba.jpg",
    "created_at": "2025-12-18T04:00:00",
    "updated_at": "2025-12-18T04:00:00",
    "deleted_at": null
  }
]
```

#### 2. **GET /api/classes/{id}** - Dapatkan Detail Kelas
- **Method**: GET
- **Auth**: Tidak diperlukan
- **Parameter**: `id` (integer) - ID kelas
- **Response**: Detail class gym berdasarkan ID

```json
{
  "id": 1,
  "nama_kelas": "Yoga",
  "deskripsi": "Yoga untuk pemula dan menengah",
  "jadwal": "Selasa, Kamis 10:00-11:00",
  "trainer": "Ibu Siti",
  "image_path": "classes/yoga.jpg",
  "created_at": "2025-12-18T04:00:00",
  "updated_at": "2025-12-18T04:00:00",
  "deleted_at": null
}
```

### Endpoint Autentikasi (Tidak memerlukan Token)

#### 3. **POST /api/register** - Daftar Pengguna Baru
- **Method**: POST
- **Auth**: Tidak diperlukan
- **Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
- **Validasi**:
  - `name`: Required
  - `email`: Required, email format, unique
  - `password`: Required, minimum 6 karakter

- **Response** (201):
```json
{
  "id": 5,
  "name": "John Doe",
  "email": "john@example.com",
  "email_verified_at": null,
  "created_at": "2025-12-24T10:30:00",
  "updated_at": "2025-12-24T10:30:00"
}
```

#### 4. **POST /api/login** - Login Pengguna
- **Method**: POST
- **Auth**: Tidak diperlukan
- **Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response Success** (200):
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "token_type": "bearer"
}
```

- **Response Error** (401):
```json
{
  "message": "Email atau password salah"
}
```

### Endpoint Proteksi (Memerlukan JWT Token)

#### 5. **GET /api/me** - Dapatkan Info Pengguna yang Login
- **Method**: GET
- **Auth**: Bearer Token (required)
- **Header**:
```
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc...
```
- **Response** (200):
```json
{
  "id": 5,
  "name": "John Doe",
  "email": "john@example.com",
  "email_verified_at": null,
  "created_at": "2025-12-24T10:30:00",
  "updated_at": "2025-12-24T10:30:00"
}
```

#### 6. **POST /api/classes** - Buat Kelas Baru
- **Method**: POST
- **Auth**: Bearer Token (required)
- **Header**:
```
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc...
Content-Type: multipart/form-data
```
- **Request Body (form-data)**:
```
nama_kelas: "CrossFit"
deskripsi: "Latihan intensitas tinggi"
jadwal: "Senin, Rabu, Jumat 06:00-07:00"
trainer: "Ahmad Wijaya"
image: [file image, max 5MB]
```
- **Validasi**:
  - `nama_kelas`: Required
  - `deskripsi`: Required
  - `jadwal`: Required
  - `trainer`: Required
  - `image`: Optional, file, max 5MB

- **Response** (201):
```json
{
  "id": 5,
  "nama_kelas": "CrossFit",
  "deskripsi": "Latihan intensitas tinggi",
  "jadwal": "Senin, Rabu, Jumat 06:00-07:00",
  "trainer": "Ahmad Wijaya",
  "image_path": "classes/1735028400_crossfit.jpg",
  "created_at": "2025-12-24T10:30:00",
  "updated_at": "2025-12-24T10:30:00",
  "deleted_at": null
}
```

#### 7. **PATCH /api/classes/{id}** - Update Kelas
- **Method**: PATCH
- **Auth**: Bearer Token (required)
- **Header**:
```
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc...
Content-Type: multipart/form-data
```
- **Parameter**: `id` (integer) - ID kelas yang akan diupdate
- **Request Body** (form-data, semua opsional):
```
nama_kelas: "CrossFit Advanced"
deskripsi: "Latihan intensitas tinggi (advanced)"
jadwal: "Senin, Rabu, Jumat, Sabtu 06:00-07:00"
trainer: "Ahmad Wijaya"
image: [file image baru, optional]
```

- **Response** (200):
```json
{
  "id": 5,
  "nama_kelas": "CrossFit Advanced",
  "deskripsi": "Latihan intensitas tinggi (advanced)",
  "jadwal": "Senin, Rabu, Jumat, Sabtu 06:00-07:00",
  "trainer": "Ahmad Wijaya",
  "image_path": "classes/1735028500_crossfit.jpg",
  "created_at": "2025-12-24T10:30:00",
  "updated_at": "2025-12-24T10:35:00",
  "deleted_at": null
}
```

#### 8. **DELETE /api/classes/{id}** - Hapus Kelas (Hard Delete)
- **Method**: DELETE
- **Auth**: Bearer Token (required)
- **Header**:
```
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc...
```
- **Parameter**: `id` (integer) - ID kelas yang akan dihapus
- **Proses**:
  - Hapus image dari storage jika ada
  - Hapus data permanen dari database (force delete)

- **Response** (200):
```json
{
  "message": "Data berhasil dihapus permanen"
}
```

#### 9. **POST /api/logout** - Logout Pengguna
- **Method**: POST
- **Auth**: Bearer Token (required)
- **Header**:
```
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc...
```
- **Response** (200):
```json
{
  "message": "Logout berhasil"
}
```

---

## 🎮 Controllers

### 1. AuthController (app/Http/Controllers/AuthController.php)

Menangani autentikasi pengguna dengan JWT.

**Methods:**

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `register()` | POST /api/register | Daftar pengguna baru |
| `login()` | POST /api/login | Login & dapatkan JWT token |
| `me()` | GET /api/me | Get info pengguna yang login |
| `logout()` | POST /api/logout | Logout & invalidate token |

**Fitur:**
- Validasi input
- Password hashing dengan bcrypt
- JWT token generation (via Laravel JWT)
- Token invalidation saat logout

---

### 2. ClassGymController (app/Http/Controllers/ClassGymController.php)

Menangani CRUD operations untuk kelas gym.

**Methods:**

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `index()` | GET /api/classes | Dapatkan semua kelas |
| `show($id)` | GET /api/classes/{id} | Dapatkan detail kelas |
| `store()` | POST /api/classes | Buat kelas baru |
| `update()` | PATCH /api/classes/{id} | Update kelas |
| `destroy()` | DELETE /api/classes/{id} | Hapus kelas permanen |

**Fitur:**
- CRUD operations
- File upload handling untuk image
- Soft delete support (via SoftDeletes)
- Hard delete dengan menghapus file storage

---

## 📊 Database Models

### 1. User Model (app/Models/User.php)

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use PHPOpenSourceSaver\JWTAuth\Contracts\JWTSubject;

class User extends Authenticatable implements JWTSubject
{
    use HasFactory, Notifiable;

    // Protected attributes
    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    // JWT Methods
    public function getJWTIdentifier() { ... }
    public function getJWTCustomClaims() { ... }
}
```

**Tabel: `users`**

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| id | BIGINT UNSIGNED | Primary Key |
| name | VARCHAR(255) | Nama pengguna |
| email | VARCHAR(255) | Email (unique) |
| email_verified_at | TIMESTAMP | Status verifikasi email |
| password | VARCHAR(255) | Password (hashed) |
| remember_token | VARCHAR(100) | Token remember me |
| created_at | TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | Waktu diupdate |

**Fitur:**
- Implements `JWTSubject` untuk JWT authentication
- Password hashing otomatis
- Timestamps otomatis (created_at, updated_at)

---

### 2. ClassGym Model (app/Models/ClassGym.php)

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ClassGym extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'classes';

    protected $fillable = [
        'nama_kelas',
        'deskripsi',
        'jadwal',
        'trainer',
        'image_path'
    ];
}
```

**Tabel: `classes`**

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| id | BIGINT UNSIGNED | Primary Key |
| nama_kelas | VARCHAR(255) | Nama kelas gym |
| deskripsi | TEXT | Deskripsi kelas |
| jadwal | VARCHAR(255) | Jadwal kelas |
| trainer | VARCHAR(255) | Nama trainer |
| image_path | VARCHAR(255) | Path ke image (nullable) |
| created_at | TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | Waktu diupdate |
| deleted_at | TIMESTAMP | Waktu soft delete (nullable) |

**Fitur:**
- Soft Delete support (data tidak dihapus, hanya ditandai deleted_at)
- Timestamps otomatis
- File upload support

---

## 🔐 Autentikasi & Keamanan

### JWT Authentication
- Library: `PHP-Open-Source-Saver/JWT`
- Token: Bearer token di header `Authorization`
- Secret key: Tersimpan di `config/jwt.php`
- TTL (Time To Live): Dapat dikonfigurasi

### Middleware Protection
- Route yang memerlukan autentikasi dibungkus dengan middleware `auth:api`
- Routes publik dapat diakses tanpa token

### Password Security
- Password di-hash menggunakan bcrypt
- Tidak pernah disimpan plain text

---

## 📝 File Upload & Storage

### Configuration
- Disk: `public` (folder `storage/app/public`)
- Max file size: 5MB (untuk image)
- Folder destination: `classes/`

### Usage
```php
// Store
$path = $request->file('image')->store('classes', 'public');

// Delete
Storage::disk('public')->delete($path);

// Access via URL
http://localhost:8000/storage/classes/filename.jpg
```

---

## 🗄️ Database Migrations

### Migration 1: Create Users Table
**File**: `database/migrations/0001_01_01_000000_create_users_table.php`
- Membuat tabel `users`
- Membuat tabel `password_reset_tokens`
- Membuat tabel `sessions`

### Migration 2: Create Classes Table
**File**: `database/migrations/2025_12_18_041301_create_classes_table.php`
- Membuat tabel `classes`
- Kolom soft delete untuk data restore

---

## 🚀 Cara Menggunakan API

### 1. Register User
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

Response akan berisi `access_token`. Gunakan token ini untuk request berikutnya.

### 3. Get All Classes (Public)
```bash
curl -X GET http://localhost:8000/api/classes
```

### 4. Create Class (Protected)
```bash
curl -X POST http://localhost:8000/api/classes \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "nama_kelas=CrossFit" \
  -F "deskripsi=Latihan intensitas tinggi" \
  -F "jadwal=Senin, Rabu, Jumat 06:00-07:00" \
  -F "trainer=Ahmad Wijaya" \
  -F "image=@/path/to/image.jpg"
```

### 5. Update Class (Protected)
```bash
curl -X PATCH http://localhost:8000/api/classes/1 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "nama_kelas=CrossFit Advanced"
```

### 6. Delete Class (Protected)
```bash
curl -X DELETE http://localhost:8000/api/classes/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 7. Get Current User (Protected)
```bash
curl -X GET http://localhost:8000/api/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 8. Logout (Protected)
```bash
curl -X POST http://localhost:8000/api/logout \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 📌 Ringkasan Endpoint

| Method | Endpoint | Auth | Deskripsi |
|--------|----------|------|-----------|
| POST | `/api/register` | ❌ | Daftar user baru |
| POST | `/api/login` | ❌ | Login & dapatkan token |
| GET | `/api/classes` | ❌ | Dapatkan semua kelas |
| GET | `/api/classes/{id}` | ❌ | Dapatkan detail kelas |
| POST | `/api/classes` | ✅ | Buat kelas baru |
| PATCH | `/api/classes/{id}` | ✅ | Update kelas |
| DELETE | `/api/classes/{id}` | ✅ | Hapus kelas |
| GET | `/api/me` | ✅ | Dapatkan info user |
| POST | `/api/logout` | ✅ | Logout user |

---

## 🔗 Relations (Relasi Database)

Saat ini:
- **User** dan **ClassGym** belum memiliki relasi langsung
- Bisa ditambahkan relasi: `User hasMany ClassGym` (jika trainer / creator kelas ingin disimpan)

---

## 📦 Dependencies

**Key Packages:**
- `laravel/framework` - Framework Laravel
- `php-open-source-saver/jwt-auth` - JWT Authentication
- `laravel/sanctum` - API Token Authentication (optional)
- `pest` - Testing Framework
- `phpunit` - Unit Testing

---

## ⚙️ Konfigurasi Penting

- **JWT Config**: `config/jwt.php`
- **Database**: `config/database.php`
- **Filesystem**: `config/filesystems.php`
- **Auth**: `config/auth.php`

---

## 📋 Status & Development

✅ **Completed:**
- User registration & login dengan JWT
- CRUD untuk kelas gym
- File upload handling
- Soft delete & hard delete

🔄 **Dapat ditambahkan:**
- Relasi User dengan ClassGym
- Enrollment system (user mengikuti kelas)
- Rating & review untuk kelas
- Pagination untuk list classes
- Search & filter functionality
- Activity logging
- Email verification

---

**Dokumentasi ini dibuat pada**: 24 December 2025

