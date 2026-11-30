import Header from './Header';
import CardMahasiswa from './components/CardMahasiswa';
import CounterMahasiswa from './components/CounterMahasiswa';
import FormMahasiswa from './components/FormMahasiswa';
import InfoMahasiswa from './components/InfoMahasiswa';

function App() {
    return (
        <div>
            <Header />

            <hr />

            <section>
                <h2>Data Mahasiswa (Props)</h2>
                <CardMahasiswa
                    nama="Andi"
                    nim="231001"
                    prodi="Informatika"
                />
                <CardMahasiswa
                    nama="Budi"
                    nim="231002"
                    prodi="Ekonomi"
                />
            </section>

            <hr />

            <CounterMahasiswa />

            <hr />

            <FormMahasiswa />

            <hr />

            <InfoMahasiswa />
        </div>
    );
}

export default App;
