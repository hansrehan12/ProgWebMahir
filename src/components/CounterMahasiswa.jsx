import { useState } from 'react';

function CounterMahasiswa() {
    const [jumlah, setJumlah] = useState(0);

    function tambah() {
        setJumlah(jumlah + 1);
    }

    return (
        <section>
            <h2>Penghitung Mahasiswa (State)</h2>
            <p>Jumlah: {jumlah}</p>
            <button onClick={tambah}>Tambah</button>
        </section>
    );
}

export default CounterMahasiswa;
