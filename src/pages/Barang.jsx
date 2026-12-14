import { useState, useEffect, useCallback } from 'react';
import {
  getBarang,
  tambahBarang,
  updateBarang,
  hapusBarang,
} from '../services/barangService';
import BarangTable from '../components/BarangTable';
import BarangForm from '../components/BarangForm';

function Barang() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    kode: '',
    nama: '',
    harga: '',
    stok: '',
  });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const fetchBarangData = useCallback(async () => {
    try {
      const response = await getBarang();
      setData(response.data.data);
      setError('');
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Gagal mengambil data barang. Periksa koneksi API.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const loadBarang = async () => {
    setLoading(true);
    setError('');
    await fetchBarangData();
  };

  useEffect(() => {
    fetchBarangData();
  }, [fetchBarangData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm({
      kode: '',
      nama: '',
      harga: '',
      stok: '',
    });
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');

    const payload = {
      ...form,
      harga: Number(form.harga),
      stok: Number(form.stok),
    };

    try {
      if (editId) {
        await updateBarang(editId, payload);
        setMessage('Barang berhasil diperbarui');
      } else {
        await tambahBarang(payload);
        setMessage('Barang berhasil ditambahkan');
      }

      resetForm();
      await loadBarang();
    } catch (err) {
      if (err.response?.status === 422) {
        const errors = err.response.data.errors;
        setError(Object.values(errors).flat().join(', '));
      } else {
        setError(
          err.response?.data?.message ||
            'Terjadi kesalahan saat menyimpan data'
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({
      kode: item.kode,
      nama: item.nama,
      harga: item.harga,
      stok: item.stok,
    });
    setMessage('');
    setError('');
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleDelete = async (id) => {
    const konfirmasi = window.confirm('Yakin ingin menghapus barang ini?');
    if (!konfirmasi) return;

    setError('');
    setMessage('');

    try {
      await hapusBarang(id);
      setMessage('Barang berhasil dihapus');
      await loadBarang();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menghapus barang');
    }
  };

  return (
    <main className="container py-4">
      <h1 className="h2 mb-4">Manajemen Data Barang</h1>

      {message && (
        <div className="alert alert-success" role="status">
          {message}
        </div>
      )}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <BarangForm
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        isEdit={editId !== null}
        saving={saving}
        onCancel={resetForm}
      />

      <BarangTable
        data={data}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </main>
  );
}

export default Barang;
