import { useState } from "react";

function FormMahasiswa({ onTambah }) {
  const [form, setForm] = useState({
    nim: "",
    nama: "",
    prodi: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nim = form.nim.trim();
    const nama = form.nama.trim();
    const prodi = form.prodi.trim();

    if (!nim || !nama || !prodi) {
      alert("Semua data harus diisi!");
      return;
    }

    onTambah({
      id: Date.now(),
      nim,
      nama,
      prodi,
    });

    setForm({
      nim: "",
      nama: "",
      prodi: "",
    });
  }

  return (
    <form className="form-mahasiswa" onSubmit={handleSubmit}>
      <label htmlFor="input-nim" className="sr-only">
        NIM
      </label>
      <input
        id="input-nim"
        type="text"
        name="nim"
        placeholder="NIM"
        value={form.nim}
        onChange={handleChange}
      />

      <label htmlFor="input-nama" className="sr-only">
        Nama
      </label>
      <input
        id="input-nama"
        type="text"
        name="nama"
        placeholder="Nama"
        value={form.nama}
        onChange={handleChange}
      />

      <label htmlFor="input-prodi" className="sr-only">
        Program Studi
      </label>
      <input
        id="input-prodi"
        type="text"
        name="prodi"
        placeholder="Program Studi"
        value={form.prodi}
        onChange={handleChange}
      />

      <button type="submit" className="btn-tambah">
        Tambah Mahasiswa
      </button>
    </form>
  );
}

export default FormMahasiswa;
