# Pertemuan 12 - React Lanjutan (`form-mahasiswa` & `manajemen-mahasiswa`)

Branch ini berisi kode praktikum **Pertemuan 12: React Lanjutan** untuk mata kuliah **Pemrograman Web Tingkat Mahir** oleh **Raihan Adi Wijiyanto**.

Kembali ke daftar seluruh pertemuan: [branch `main`](https://github.com/hansrehan12/ProgWebMahir/tree/main).

---

## Struktur Folder

Branch ini mencakup dua bagian praktikum Pertemuan 12 secara berurutan:

### 1. `form-mahasiswa/` (Praktikum Form - 4 Tahap)
Latihan bertahap pengelolaan form di React yang dipecah menjadi empat komponen pada `src/components/` dan digabungkan di `src/App.jsx`:

- `src/components/FormSederhana.jsx`: form HTML dasar (input Nama Mahasiswa, NIM, dan tombol Simpan).
- `src/components/FormUseState.jsx`: *Controlled Component* menggunakan `useState` dengan live preview `Data yang diinput:` secara langsung saat diketik.
- `src/components/FormSubmit.jsx`: penanganan pengiriman form lewat `onSubmit={handleSubmit}` dan `e.preventDefault()` dengan notifikasi `alert`.
- `src/components/FormValidasi.jsx`: validasi input kosong (`trim()`) yang menampilkan peringatan `"Nama dan NIM wajib diisi!"` atau `"Data berhasil disimpan!"`.

#### Cara Menjalankan
```bash
cd form-mahasiswa
npm install
npm run dev
```

#### Hasil Output Praktikum Form
![Hasil Praktikum Form](screenshots/01-praktikum-form.png)

---

### 2. `manajemen-mahasiswa/` (Aplikasi Manajemen Mahasiswa)
Implementasi utuh **Aplikasi Manajemen Mahasiswa** menggunakan **Component Composition**, **Lifting State Up**, dan komunikasi **Child ke Parent** via callback props:

- `src/App.jsx`: komponen induk yang menyimpan state daftar mahasiswa (data awal `Andi` dan `Budi`), fungsi `tambahMahasiswa` dan `hapusMahasiswa`, serta menggabungkan komponen form dan tabel.
- `src/components/FormMahasiswa.jsx`: kartu form horizontal berisi input `NIM`, `Nama`, `Program Studi`, validasi wajib diisi (`"Semua data harus diisi!"`), pengiriman data lewat `onTambah`, dan reset input otomatis.
- `src/components/TabelMahasiswa.jsx`: kartu tabel daftar mahasiswa (`NIM`, `Nama`, `Prodi`, `Aksi`), tombol hapus per baris lewat `onHapus`, serta tampilan kosong `"Belum ada data mahasiswa"` saat semua data dihapus.
- `src/App.css` & `src/index.css`: styling kartu form horizontal, tabel dengan header biru muda, tombol tambah biru, tombol hapus merah, fokus keyboard, dan responsif mobile.

#### Cara Menjalankan
```bash
cd manajemen-mahasiswa
npm install
npm run dev
```

Buka `http://localhost:5173` pada browser.

#### Hasil Output Aplikasi Manajemen Mahasiswa
![Hasil Aplikasi Manajemen Mahasiswa](screenshots/02-manajemen-mahasiswa.png)
