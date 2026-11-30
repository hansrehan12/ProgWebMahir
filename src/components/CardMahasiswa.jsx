function CardMahasiswa({ nama, nim, prodi }) {
    return (
        <div>
            <h3>{nama}</h3>
            <p>NIM: {nim}</p>
            <p>Prodi: {prodi}</p>
        </div>
    );
}

export default CardMahasiswa;
