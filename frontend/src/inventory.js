export const modules = {
  barang: {
    title: 'Barang',
    singular: 'barang',
    endpoint: '/barangs',
    id: 'id_barang_550',
    fields: [
      { name: 'kode_barang_550', label: 'Kode barang', placeholder: 'BRG-006', maxLength: 20 },
      { name: 'nama_barang_550', label: 'Nama barang', placeholder: 'Nama barang', maxLength: 150 },
      { name: 'id_kategori_550', label: 'Kategori', kind: 'category', wide: true },
      { name: 'harga_550', label: 'Harga satuan (Rp)', kind: 'number', step: '0.01', max: 9999999999.99 },
      { name: 'stok_550', label: 'Stok', kind: 'number', step: '1', max: 2147483647 },
    ],
  },
  kategori: {
    title: 'Kategori',
    singular: 'kategori',
    endpoint: '/kategoris',
    id: 'id_kategori_550',
    fields: [
      { name: 'kode_kategori_550', label: 'Kode kategori', placeholder: 'KTG-04', maxLength: 10 },
      { name: 'nama_kategori_550', label: 'Nama kategori', placeholder: 'Nama kategori', maxLength: 100 },
      { name: 'keterangan_550', label: 'Keterangan', kind: 'textarea', maxLength: 10000, wide: true },
    ],
  },
}

export const currency = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export const quantity = new Intl.NumberFormat('id-ID')

