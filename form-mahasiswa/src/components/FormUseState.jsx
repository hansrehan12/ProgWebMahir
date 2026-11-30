import { useState } from "react";

function FormUseState() {
    const [nama, setNama] = useState("");
    const [nim, setNim] = useState("");

    return (
        <section>
            <h2>2. Form Menggunakan useState (Controlled Component)</h2>
            <form>
                <label>Nama Mahasiswa</label>
                <input
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                />
                <br /><br />
                <label>NIM</label>
                <input
                    type="text"
                    value={nim}
                    onChange={(e) => setNim(e.target.value)}
                />
                <br /><br />
                <h3>Data yang diinput:</h3>
                <p>Nama: {nama}</p>
                <p>NIM: {nim}</p>
            </form>
        </section>
    );
}

export default FormUseState;
