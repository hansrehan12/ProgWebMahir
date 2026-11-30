import { useState } from "react";
import FormMahasiswa from "./components/FormMahasiswa";
import TabelMahasiswa from "./components/TabelMahasiswa";
import "./App.css";

function App() {
  const [mahasiswa, setMahasiswa] = useState([
    {
      id: 1,
      nim: "2026001",
      nama: "Andi",
      prodi: "Informatika",
    },
    {
      id: 2,
      nim: "2026002",
      nama: "Budi",
      prodi: "Sistem Informasi",
    },
  ]);

  function tambahMahasiswa(dataBaru) {
    setMahasiswa((prev) => [...prev, dataBaru]);
  }

  function hapusMahasiswa(id) {
    setMahasiswa((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <main className="container">
      <h1>Manajemen Mahasiswa</h1>

      <FormMahasiswa onTambah={tambahMahasiswa} />

      <h2>Daftar Mahasiswa</h2>

      <TabelMahasiswa data={mahasiswa} onHapus={hapusMahasiswa} />
    </main>
  );
}

export default App;
