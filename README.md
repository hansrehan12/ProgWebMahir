# Pemrograman Web Tingkat Mahir (Laravel & React)

Repository praktikum mata kuliah **Pemrograman Web Tingkat Mahir** oleh **Raihan Adi Wijiyanto**.

Setiap materi dipisahkan ke dalam **branch tersendiri** agar proyek Laravel dan React tetap bersih serta mudah ditelusuri.

## Daftar Branch

| Branch | Materi | Topik | Stack |
| --- | --- | --- | --- |
| [`main`](https://github.com/hansrehan12/ProgWebMahir/tree/main) | Laravel (Dasar, CRUD & REST API) | Sistem Informasi Siakad (Routing, Controller, Blade, CRUD & REST API Mahasiswa/Dosen) | Laravel 13, SQLite, Blade, Fetch API |
| [`pertemuan-11-react-fundamental`](https://github.com/hansrehan12/ProgWebMahir/tree/pertemuan-11-react-fundamental) | Pertemuan 11 | React Fundamental (Component, Props, State, Event, Conditional Rendering, List & Key) | React 19, Vite |
| [`pertemuan-12-react-lanjutan`](https://github.com/hansrehan12/ProgWebMahir/tree/pertemuan-12-react-lanjutan) | Pertemuan 12 | React Lanjutan (Praktikum Form & Aplikasi Manajemen Mahasiswa) | React 19, Vite |
| [`pertemuan-13-react-laravel-api`](https://github.com/hansrehan12/ProgWebMahir/tree/pertemuan-13-react-laravel-api) | Pertemuan 13 | Integrasi React + Laravel REST API (CRUD Data Barang) | React 19, Vite, Axios, Bootstrap, Laravel API |
| [`pertemuan-14-jwt-auth`](https://github.com/hansrehan12/ProgWebMahir/tree/pertemuan-14-jwt-auth) | Pertemuan 14 | Authentication React + Laravel API (JWT Login, Protected Route, Logout) | React 19, Vite, React Router, Axios, Laravel JWT |

---

## Ringkasan Branch `main` (Laravel)

Branch ini berisi proyek **Sistem Informasi Siakad** berbasis Laravel dengan database SQLite. Fitur yang diimplementasikan meliputi:

- **Routing, Controller, dan Blade Layout**: halaman dashboard, profil, pendidikan, serta tata letak sidebar bersama (`resources/views/layouts/app.blade.php`).
- **CRUD Resource & Soft Delete**: pengelolaan data **Dosen** (termasuk trash, restore, dan force delete), **Mata Kuliah**, dan **Pengawas** menggunakan Eloquent dan validasi Form Request.
- **REST API & Client Fetch API**:
  - Endpoint `/api/mahasiswa` (`MahasiswaApiController`, `MahasiswaRequest`, `MahasiswaResource`) beserta tampilan client interaktif di `/mahasiswa-api` (pencarian, pengurutan, pagination, tambah, detail, edit, hapus).
  - Endpoint `/api/dosen` (`DosenApiController`, `DosenRequest`, `DosenResource`) beserta tampilan client interaktif di `/dosen-api`.
  - Endpoint `/api/barang` (`BarangController`, `BarangRequest`, `BarangSeeder`, `config/cors.php`) serta autentikasi **JWT** (`AuthController`, `LoginRequest`, `UserSeeder`, guard `api` pada `config/auth.php`, `config/jwt.php`) untuk integrasi dengan frontend React pada branch `pertemuan-13-react-laravel-api` dan `pertemuan-14-jwt-auth`.

### Cara Menjalankan

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

Buka `http://127.0.0.1:8000` pada browser.

---

## Hasil Output

### Dashboard Siakad (`/`)
![Dashboard Siakad](docs/screenshots/dashboard.png)

### Mahasiswa REST API Client (`/mahasiswa-api`)
![Mahasiswa REST API](docs/screenshots/mahasiswa-rest-api.png)

### Dosen REST API Client (`/dosen-api`)
![Dosen REST API](docs/screenshots/dosen-rest-api.png)
