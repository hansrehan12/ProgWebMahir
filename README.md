# Pertemuan 13 - Integrasi React & Laravel REST API (`barang-react`)

Branch ini berisi kode Frontend React praktikum **Pertemuan 13: React + Laravel REST API (Studi Kasus: Manajemen Data Barang)** untuk mata kuliah **Pemrograman Web Tingkat Mahir** oleh **Raihan Adi Wijiyanto**.

Backend REST API (`/api/barang`) berada pada [branch `main`](https://github.com/hansrehan12/ProgWebMahir/tree/main).

---

## Struktur dan Komponen Utama

| File | Fungsi |
| --- | --- |
| `src/services/api.js` | Konfigurasi instance Axios ke `http://127.0.0.1:8000/api` dengan header JSON. |
| `src/services/barangService.js` | Layanan HTTP CRUD (`getBarang`, `getBarangById`, `tambahBarang`, `updateBarang`, `hapusBarang`). |
| `src/components/BarangForm.jsx` | Form Tambah & Edit Barang (`kode`, `nama`, `harga`, `stok`) dengan status tombol menyimpan dan batal. |
| `src/components/BarangTable.jsx` | Tabel daftar barang dengan loading spinner, format Rupiah, empty state, serta tombol Edit & Hapus. |
| `src/pages/Barang.jsx` | Halaman utama CRUD yang mengelola state data, form, mode edit, loading state, pesan sukses, dan error handling `422`. |

---

## Cara Menjalankan

1. Jalankan **Backend Laravel** (dari branch `main`):
   ```bash
   php artisan migrate
   php artisan db:seed --class=BarangSeeder
   php artisan serve
   ```
2. Jalankan **Frontend React** (dari branch ini):
   ```bash
   npm install
   npm run dev
   ```
3. Buka `http://localhost:5173` pada browser.

---

## Hasil Pengujian

### 1. Frontend React (`http://localhost:5173`)
![Tampilan Aplikasi Manajemen Data Barang](screenshots/frontend-barang.png)

### 2. Backend REST API (Postman)

#### GET `/api/barang` (200 OK)
![GET Barang](screenshots/api-get.png)

#### POST `/api/barang` Valid (201 Created)
![POST Barang Valid](screenshots/api-post-201.png)

#### POST `/api/barang` Invalid (422 Validation Error)
![POST Barang Invalid](screenshots/api-post-422.png)

#### PUT `/api/barang/{id}` (200 OK)
![PUT Barang](screenshots/api-put-200.png)

#### DELETE `/api/barang/{id}` (200 OK)
![DELETE Barang](screenshots/api-delete-200.png)
