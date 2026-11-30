# Pertemuan 11 - React Fundamental (`belajar-react`)

Branch ini berisi kode praktikum **Pertemuan 11: React Fundamental** untuk mata kuliah **Pemrograman Web Tingkat Mahir** oleh **Raihan Adi Wijiyanto**.

Kembali ke daftar seluruh pertemuan: [branch `main`](https://github.com/hansrehan12/ProgWebMahir/tree/main).

---

## Materi dan Komponen yang Diimplementasikan

Seluruh konsep dasar React dipraktikkan sebagai komponen modular dan digabungkan di `src/App.jsx`:

| File | Konsep | Penjelasan |
| --- | --- | --- |
| `src/Header.jsx` | Component | Menampilkan judul utama aplikasi (`Aplikasi Akademik`) dan teks sambutan dashboard. |
| `src/components/CardMahasiswa.jsx` | Props | Menerima data `nama`, `nim`, dan `prodi` dari komponen induk (`App.jsx`) untuk menampilkan kartu profil mahasiswa (Andi dan Budi). |
| `src/components/CounterMahasiswa.jsx` | State (`useState`) | Mengelola nilai `jumlah` menggunakan `useState(0)` dan tombol `Tambah` untuk menaikkan hitungan secara reaktif. |
| `src/components/FormMahasiswa.jsx` | Event Handling, List & Key | Form input nama dan nilai mahasiswa dengan handler `onSubmit` (`preventDefault`), penambahan item ke state array dengan `key={item.id}`, serta tombol `Hapus` per baris. |
| `src/components/InfoMahasiswa.jsx` | Conditional Rendering | Menggunakan state boolean `tampil` untuk membuka dan menyembunyikan detail informasi mahasiswa lewat tombol `Tampilkan` / `Sembunyikan`. |
| `src/App.jsx` | Komposisi Utama | Menggabungkan seluruh komponen praktikum dalam satu halaman dengan pemisah `<hr />`. |

---

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` pada browser.

---

## Hasil Output

![Hasil Praktikum Pertemuan 11 - React Fundamental](screenshots/hasil-pertemuan-11.png)
