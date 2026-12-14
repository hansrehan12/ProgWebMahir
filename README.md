# Pertemuan 14 - Authentication React & Laravel API (JWT)

Branch ini berisi kode Frontend React praktikum **Pertemuan 14: Authentication React + Laravel API (JWT)** untuk mata kuliah **Pemrograman Web Tingkat Mahir** oleh **Raihan Adi Wijiyanto**.

Backend JWT REST API (`/api/auth/*` dan `/api/barang`) berada pada [branch `main`](https://github.com/hansrehan12/ProgWebMahir/tree/main).

---

## Fitur dan Struktur Utama

| File | Fungsi |
| --- | --- |
| `src/services/api.js` | Konfigurasi Axios dengan *request interceptor* untuk menyisipkan `Authorization: Bearer <token>` dari `sessionStorage`. |
| `src/services/authService.js` | Layanan HTTP autentikasi (`loginAPI`, `getUserAPI`, `logoutAPI`, `refreshAPI`). |
| `src/contexts/AuthContext.jsx` | Manajemen state autentikasi global (`user`, `loading`, `isAuthenticated`, `login`, `logout`). |
| `src/components/ProtectedRoute.jsx` | Pembatas rute privat yang mengarahkan pengguna ke `/login` jika belum terautentikasi. |
| `src/pages/Login.jsx` | Halaman form login dengan validasi dan tampilan pesan error jika kredensial salah. |
| `src/pages/Dashboard.jsx` | Halaman utama terlindungi dengan navbar user, tombol Logout, dan komponen `<Barang />`. |
| `src/App.jsx` | Pengaturan routing aplikasi menggunakan `react-router-dom`. |

---

## Cara Menjalankan

1. Jalankan **Backend Laravel** (dari branch `main`):
   ```bash
   composer install
   php artisan migrate
   php artisan db:seed --class=UserSeeder
   php artisan db:seed --class=BarangSeeder
   php artisan serve
   ```
2. Jalankan **Frontend React** (dari branch ini):
   ```bash
   npm install
   npm run dev
   ```
3. Buka `http://localhost:5173` dan login menggunakan akun seeder (`admin@siakad.test` / `admin123`).

---

## Hasil Pengujian

### 1. Frontend React

#### Halaman Login Awal (`/login`)
![Halaman Login](screenshots/fe-01-login.png)

#### Validasi Login Gagal (`401`)
![Login Error](screenshots/fe-02-login-error.png)

#### Dashboard Data Barang Setelah Login
![Dashboard Data Barang](screenshots/fe-03-dashboard.png)

### 2. Backend JWT REST API (Postman)

#### POST `/api/auth/login` (200 OK)
![JWT Login](screenshots/jwt-01-login.png)

#### GET `/api/auth/me` dengan Bearer Token (200 OK)
![JWT Me](screenshots/jwt-02-me.png)

#### GET `/api/barang` dengan Bearer Token (200 OK)
![JWT Barang Dengan Token](screenshots/jwt-03-barang-token.png)

#### GET `/api/barang` Tanpa Token (401 Unauthenticated)
![JWT Barang Tanpa Token](screenshots/jwt-04-barang-tanpa-token.png)

#### POST `/api/auth/logout` (200 OK)
![JWT Logout](screenshots/jwt-05-logout.png)
