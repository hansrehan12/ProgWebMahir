function TabelMahasiswa({ data, onHapus }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>NIM</th>
            <th>Nama</th>
            <th>Prodi</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td className="nim-cell">{item.nim}</td>
              <td>{item.nama}</td>
              <td>{item.prodi}</td>
              <td>
                <button
                  type="button"
                  className="btn-hapus"
                  onClick={() => onHapus(item.id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}

          {data.length === 0 && (
            <tr>
              <td colSpan="4" className="empty-state">
                Belum ada data mahasiswa
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TabelMahasiswa;
