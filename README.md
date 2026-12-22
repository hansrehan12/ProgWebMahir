# Inventaris 550

Tugas Pertemuan 15 Pemrograman Web Tingkat Mahir,. Raihan Adi Wijiyanto (2411501550).

React dan Axios menampilkan inventaris dari Laravel REST API. Laravel memakai MySQL dengan database `db_inventaris_550`. Satu kategori dapat dipakai banyak barang. Kategori yang masih dipakai harus dikosongkan sebelum dihapus.

## Jalankan secara lokal

Siapkan PHP 8.4.1+ dengan PDO MySQL, Composer 2, Node.js 22.12+ dan MySQL 8 atau MariaDB yang kompatibel. Versi minimum PHP mengikuti dependensi di `composer.lock`. Proyek diuji dengan PHP 8.5, Node.js 24 dan MariaDB 10.4 bawaan XAMPP.

1. Jalankan MySQL. Buat database kosong dengan SQL berikut.

   ```sql
   CREATE DATABASE db_inventaris_550 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

2. Dari folder proyek, siapkan backend. Isi `DB_USERNAME` dan `DB_PASSWORD` pada `backend/.env` sesuai akun MySQL lokal. Pada XAMPP bawaan, pengguna lokal biasanya `root`.

   ```powershell
   cd backend
   composer install
   Copy-Item .env.example .env
   php artisan key:generate
   php artisan migrate --seed
   php artisan serve --host=127.0.0.1 --port=8000
   ```

   Sebagai alternatif untuk database kosong, impor `db_inventaris_550.sql` melalui tab **Import** di phpMyAdmin dengan database `db_inventaris_550` terpilih. Berkas SQL sudah membuat dan mengisi kedua tabel aplikasi. Jika memakai impor ini, lewati `php artisan migrate --seed` karena tabelnya sudah terbentuk. Instalasi lewat migrasi menyertakan riwayat migrasi Laravel.

3. Buka terminal kedua dari folder proyek. Salin `frontend/.env.example` dan sesuaikan `VITE_API_URL` jika alamat Laravel berubah. Jalankan frontend.

   ```powershell
   cd frontend
   npm ci
   Copy-Item .env.example .env
   npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
   ```

   Buka [http://127.0.0.1:5173](http://127.0.0.1:5173). Untuk mencoba build yang disertakan, jalankan `npm run preview -- --host 127.0.0.1 --port 4173` dan buka port 4173. Backend tetap berjalan saat frontend dipakai.

## REST API

| Metode | URL | Hasil |
| --- | --- | --- |
| GET | `/api/kategoris`, `/api/barangs` | Daftar JSON, 200. Barang menyertakan objek kategori. |
| GET | `/api/kategoris/{id}`, `/api/barangs/{id}` | Detail 200 atau 404. |
| POST | `/api/kategoris`, `/api/barangs` | Data dibuat, 201. |
| PUT / PATCH | `/api/kategoris/{id}`, `/api/barangs/{id}` | Data diperbarui, 200. PATCH menerima perubahan parsial. |
| DELETE | `/api/kategoris/{id}`, `/api/barangs/{id}` | Pesan penghapusan, 200. |

Respons 422 memuat galat validasi JSON. Contoh filter gabungan adalah `GET /api/barangs?q=mouse&id_kategori_550=1`.

## Siapkan server

1. Pasang PHP, Composer, Node.js, dan MySQL. Buat database serta pengguna khusus aplikasi, lalu siapkan `backend/.env` dari contoh. Isi `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL` sesuai alamat backend, konfigurasi database, dan `CORS_ALLOWED_ORIGINS` dengan origin frontend yang diizinkan, misalnya `https://inventaris.example.com`. Pisahkan beberapa origin dengan koma.
2. Dari `backend/`, jalankan perintah berikut pada instalasi baru dengan database kosong. Jalankan `key:generate` hanya saat `APP_KEY` masih kosong. Tambahkan seed jika server perlu data demo.

   ```sh
   composer install --no-dev --optimize-autoloader
   php artisan key:generate
   php artisan migrate --force
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```

3. Arahkan document root virtual host backend ke `backend/public/`. Teruskan rute API ke `public/index.php` melalui konfigurasi Laravel standar di Apache/Nginx. Beri pengguna web hak tulis pada `storage/` dan `bootstrap/cache/`. Setelah mengubah `.env`, jalankan kembali `php artisan config:cache`.
4. Di `frontend/.env.production`, atur `VITE_API_URL=https://api.example.com/api` sesuai alamat backend. Jalankan `npm ci` dan `npm run build` dari `frontend/`. Sajikan isi `frontend/dist/` melalui virtual host frontend. Nilai URL API ikut dikompilasi sehingga perubahan alamat memerlukan build ulang. Hasil build yang disertakan memakai API lokal `http://127.0.0.1:8000/api`.
5. Uji `GET /up` dan `GET /api/barangs` pada backend, lalu uji tampilan dan operasi simpan dari origin frontend. Pakai HTTPS sesuai konfigurasi server. Untuk penggunaan kelas, jalankan demo di localhost atau jaringan terbatas karena endpoint CRUD dapat diakses tanpa login.

## Isi pengumpulan

- `backend/` dan `frontend/` berisi source, lockfile, dan contoh konfigurasi.
- `frontend/dist/` adalah hasil build React.
- `db_inventaris_550.sql` berisi skema, relasi, 3 kategori dan 5 barang.
- `Laporan_Pertemuan_15_2411501550.docx`  memuat penjelasan dan hasil pengujian.
