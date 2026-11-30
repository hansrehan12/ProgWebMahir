import { useState } from "react";

function FormSubmit() {
    const [nama, setNama] = useState("");
    const [nim, setNim] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        alert(
            "Nama: " + nama +
            "\nNIM: " + nim
        );
    }

    return (
        <section>
            <h2>3. Menangani Submit Form</h2>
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

export default FormSubmit;
