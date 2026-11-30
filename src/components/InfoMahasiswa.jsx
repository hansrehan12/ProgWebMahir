import { useState } from 'react';

function InfoMahasiswa() {
    const [tampil, setTampil] = useState(false);

    return (
        <section>
            <h2>Informasi Mahasiswa (Conditional Rendering)</h2>

            <button onClick={() => setTampil(!tampil)}>
                {tampil ? 'Sembunyikan' : 'Tampilkan'}
            </button>

            {tampil && (
                <div>
                    <h3>Andi Pratama</h3>
                    <p>NIM: 231001</p>
                    <p>Prodi: Informatika</p>
                </div>
            )}
        </section>
    );
}

export default InfoMahasiswa;
