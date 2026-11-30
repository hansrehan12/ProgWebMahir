import FormSederhana from "./components/FormSederhana";
import FormUseState from "./components/FormUseState";
import FormSubmit from "./components/FormSubmit";
import FormValidasi from "./components/FormValidasi";

function App() {
    return (
        <div>
            <header>
                <h1>Form Data Mahasiswa</h1>
                <p>Praktikum Form Pertemuan 12 (React Lanjutan)</p>
            </header>

            <hr />

            <FormSederhana />

            <hr />

            <FormUseState />

            <hr />

            <FormSubmit />

            <hr />

            <FormValidasi />
        </div>
    );
}

export default App;
