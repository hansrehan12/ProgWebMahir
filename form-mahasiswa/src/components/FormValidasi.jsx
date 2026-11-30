import { useState } from "react";

function FormValidasi() {
    const [nama, setNama] = useState("");
    const [nim, setNim] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (nama.trim() === "" || nim.trim() === "") {
            alert("Nama dan NIM wajib diisi!");
            return;
        }

        alert("Data berhasil disimpan!");
    }

    return (
        <section>
            <h2>4. Menambah Validasi Form</h2>
            <form onSubmit={handleSubmit}>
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
                <button type="submit">
                    Simpan
                </button>
            </form>
        </section>
    );
}

export default FormValidasi;
