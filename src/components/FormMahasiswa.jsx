import { useState } from 'react';

function FormMahasiswa() {
    const [nama, setNama] = useState('');
    const [nilai, setNilai] = useState('');
    const [mahasiswa, setMahasiswa] = useState([
        { id: 1, nama: 'Andi', nilai: 85 },
        { id: 2, nama: 'Budi', nilai: 90 },
        { id: 3, nama: 'Citra', nilai: 88 },
    ]);

    function tambahMahasiswa(event) {
        event.preventDefault();
        if (!nama.trim() || !nilai.trim()) return;

        const dataBaru = {
            id: Date.now(),
            nama: nama.trim(),
            nilai: Number(nilai),
        };

        setMahasiswa((prev) => [...prev, dataBaru]);
        setNama('');
        setNilai('');
    }

    function hapusMahasiswa(id) {
        setMahasiswa((prev) => prev.filter((item) => item.id !== id));
    }

    return (
        <section>
            <h2>Daftar Mahasiswa (Event Handling, List &amp; Key)</h2>

            <form onSubmit={tambahMahasiswa}>
                <input
                    value={nama}
                    onChange={(event) => setNama(event.target.value)}
                    placeholder="Nama mahasiswa"
                />
                <input
                    type="number"
                    min="0"
                    max="100"
                    value={nilai}
                    onChange={(event) => setNilai(event.target.value)}
                    placeholder="Nilai"
                />
                <button type="submit">Tambah</button>
            </form>

            {mahasiswa.length === 0 ? (
                <p>Belum ada data mahasiswa.</p>
            ) : (
                <ul>
                    {mahasiswa.map((item) => (
                        <li key={item.id}>
                            {item.nama} — Nilai: {item.nilai}{' '}
                            <button onClick={() => hapusMahasiswa(item.id)}>
                                Hapus
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default FormMahasiswa;
