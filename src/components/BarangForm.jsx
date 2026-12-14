function BarangForm({
  form,
  onChange,
  onSubmit,
  isEdit,
  saving,
  onCancel,
}) {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">
          {isEdit ? 'Edit Barang' : 'Tambah Barang'}
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={onSubmit}>
          <div className="row">
            <div className="col-md-3 mb-3">
              <label htmlFor="kode" className="form-label">
                Kode Barang
              </label>
              <input
                id="kode"
                type="text"
                name="kode"
                className="form-control"
                value={form.kode}
                onChange={onChange}
                required
              />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="nama" className="form-label">
                Nama Barang
              </label>
              <input
                id="nama"
                type="text"
                name="nama"
                className="form-control"
                value={form.nama}
                onChange={onChange}
                required
              />
            </div>

            <div className="col-md-3 mb-3">
              <label htmlFor="harga" className="form-label">
                Harga
              </label>
              <input
                id="harga"
                type="number"
                name="harga"
                className="form-control"
                value={form.harga}
                onChange={onChange}
                min="0"
                required
              />
            </div>

            <div className="col-md-2 mb-3">
              <label htmlFor="stok" className="form-label">
                Stok
              </label>
              <input
                id="stok"
                type="number"
                name="stok"
                className="form-control"
                value={form.stok}
                onChange={onChange}
                min="0"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary me-2"
            disabled={saving}
          >
            {saving
              ? 'Menyimpan...'
              : isEdit
                ? 'Update Barang'
                : 'Simpan Barang'}
          </button>

          {isEdit && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Batal
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default BarangForm;
