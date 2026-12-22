import { useEffect, useState } from 'react'
import { AlertCircle, ArrowUpRight, Boxes, CheckCircle2, ChevronDown, Layers3, LoaderCircle, Package, Pencil, Plus, Search, Trash2, X } from 'lucide-react'
import { api, errorMessage } from './api'
import InventoryDialog from './InventoryDialog'
import { currency, modules, quantity } from './inventory'

function useInventory(path, revision, query = '', category = '', enabled = true) {
  const [state, setState] = useState({ data: [], loading: true, error: '' })

  useEffect(() => {
    if (!enabled) return
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      setState((previous) => ({ ...previous, loading: true, error: '' }))
      try {
        const { data } = await api.get(path, {
          signal: controller.signal,
          params: { q: query || undefined, id_kategori_550: category || undefined },
        })
        if (!controller.signal.aborted) setState({ data, loading: false, error: '' })
      } catch (error) {
        if (!controller.signal.aborted) setState({ data: [], loading: false, error: errorMessage(error) })
      }
    }, query ? 180 : 0)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [path, revision, query, category, enabled])

  return state
}

function ItemCells({ row }) {
  return (
    <>
      <td><code>{row.kode_barang_550}</code></td>
      <td className="name-cell">{row.nama_barang_550}</td>
      <td><span className="tag">{row.kategori?.nama_kategori_550 ?? '—'}</span></td>
      <td className="number">{currency.format(row.harga_550)}</td>
      <td className="number"><span className={row.stok_550 ? 'stock' : 'stock out'}>{quantity.format(row.stok_550)}</span></td>
    </>
  )
}

function CategoryCells({ row }) {
  return (
    <>
      <td><code>{row.kode_kategori_550}</code></td>
      <td className="name-cell">{row.nama_kategori_550}</td>
      <td className="description-cell">{row.keterangan_550 || '—'}</td>
      <td className="number">{quantity.format(row.barangs_count)}</td>
    </>
  )
}

function initialView() {
  return window.location.hash === '#kategori' ? 'kategori' : 'barang'
}

export default function App() {
  const [view, setView] = useState(initialView)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [revision, setRevision] = useState(0)
  const [modal, setModal] = useState(null)
  const [notice, setNotice] = useState('')
  const itemsPage = view === 'barang'
  const config = modules[view]
  const categories = useInventory('/kategoris', revision)
  const filterCategory = categories.data.some((row) => String(row.id_kategori_550) === category) ? category : ''
  const allItems = useInventory('/barangs', revision)
  const filtered = Boolean(query.trim() || filterCategory)
  const filteredItems = useInventory('/barangs', revision, query.trim(), filterCategory, itemsPage && filtered)
  const current = itemsPage ? (filtered ? filteredItems : allItems) : categories
  const headings = itemsPage ? ['Kode', 'Nama barang', 'Kategori', 'Harga satuan', 'Stok'] : ['Kode', 'Nama kategori', 'Keterangan', 'Jumlah barang']
  const summary = [
    { label: 'Jenis barang', number: allItems.data.length, icon: Package, tone: 'mint', unavailable: allItems.loading || allItems.error },
    { label: 'Kategori', number: categories.data.length, icon: Layers3, tone: 'lavender', unavailable: categories.loading || categories.error },
    { label: 'Total unit stok', number: allItems.data.reduce((total, item) => total + item.stok_550, 0), icon: Boxes, tone: 'sand', unavailable: allItems.loading || allItems.error },
  ]

  useEffect(() => {
    const navigate = () => {
      setView(initialView())
      setModal(null)
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 5500)
    return () => clearTimeout(timer)
  }, [notice])

  function saved(message) {
    setModal(null)
    setNotice(message)
    setRevision((value) => value + 1)
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#barang"><span className="brand-mark"><Boxes size={24} strokeWidth={1.8} /></span> Inventaris<span className="brand-number">550</span></a>
          <nav aria-label="Menu utama">
            <a href="#barang" aria-current={itemsPage ? 'page' : undefined}><Package size={16} /> Barang</a>
            <a href="#kategori" aria-current={!itemsPage ? 'page' : undefined}><Layers3 size={16} /> Kategori</a>
          </nav>
        </div>
      </header>

      <main className="workspace">
        <header className="page-heading">
          <div>
            <h1>Inventaris {config.title === 'Barang' ? 'Barang' : 'per Kategori'}</h1>
            <p>{itemsPage ? 'Kelola daftar barang, harga, dan ketersediaan stok.' : 'Kelola kategori untuk mengelompokkan barang dalam inventaris.'}</p>
          </div>
          <button className="button primary" onClick={() => setModal({ mode: 'add' })}
            disabled={itemsPage && (categories.loading || Boolean(categories.error) || !categories.data.length)}>
            <Plus size={19} /> Tambah {config.title}
          </button>
        </header>

        <section className="stats" aria-label="Ringkasan inventaris">
          {summary.map(({ label, number, icon: Icon, tone, unavailable }) => (
            <article className="stat" key={label}>
              <span className={'stat-icon ' + tone}><Icon size={21} strokeWidth={1.7} /></span>
              <div><p>{label}</p><strong>{unavailable ? '—' : quantity.format(number)}</strong></div>
            </article>
          ))}
        </section>

        {itemsPage && !categories.loading && !categories.error && categories.data.length === 0 && (
          <p className="inline-note">Buat <a href="#kategori">kategori pertama <ArrowUpRight size={13} /></a> sebelum menambah barang.</p>
        )}
        {itemsPage && categories.error && (
          <div className="inline-note error-note" role="alert"><AlertCircle size={18} /> Kategori gagal dimuat. {categories.error}
            <button className="button secondary compact" onClick={() => setRevision((value) => value + 1)}>Coba lagi</button>
          </div>
        )}

        <section className="inventory-card" aria-labelledby="list-heading">
          <div className="card-heading">
            <div className="card-title"><h2 id="list-heading">Daftar {config.title}</h2>{!current.loading && !current.error && <span>{quantity.format(current.data.length)} {config.singular}</span>}</div>
            {itemsPage && <div className="filters">
              <label className="search">
                <Search size={17} />
                <input type="search" aria-label="Cari kode atau nama barang" placeholder="Cari kode atau nama" value={query} maxLength={150} onChange={(event) => setQuery(event.target.value)} />
              </label>
              <label className="select-wrap">
                <select aria-label="Filter kategori" value={filterCategory} onChange={(event) => setCategory(event.target.value)}>
                  <option value="">Semua kategori</option>
                  {categories.data.map((row) => <option key={row.id_kategori_550} value={row.id_kategori_550}>{row.nama_kategori_550}</option>)}
                </select>
                <ChevronDown size={16} />
              </label>
            </div>}
          </div>
          <div className="table-scroll">
            <table>
              <thead><tr>
                {headings.map((heading, index) => <th key={heading} scope="col" className={index >= 3 ? 'number' : undefined}>{heading}</th>)}
                <th scope="col" className="actions">Aksi</th>
              </tr></thead>
              <tbody>
                {current.loading ? (
                  <tr><td className="table-state" colSpan={headings.length + 1}><span role="status"><LoaderCircle size={18} className="spinner" /> Memuat data…</span></td></tr>
                ) : current.error ? (
                  <tr><td className="table-state" colSpan={headings.length + 1}>
                    <span role="alert"><AlertCircle size={18} /> {current.error}</span>
                    <button className="button secondary compact" onClick={() => setRevision((value) => value + 1)}>Coba lagi</button>
                  </td></tr>
                ) : current.data.length ? current.data.map((row) => {
                  const name = row.nama_barang_550 ?? row.nama_kategori_550
                  return <tr key={row[config.id]}>
                    {itemsPage ? <ItemCells row={row} /> : <CategoryCells row={row} />}
                    <td className="actions">
                      <button className="icon-button" title="Edit" aria-label={'Edit ' + name} onClick={() => setModal({ mode: 'edit', entry: row })}><Pencil size={16} /></button>
                      <button className="icon-button remove" title="Hapus" aria-label={'Hapus ' + name} onClick={() => setModal({ mode: 'delete', entry: row })}><Trash2 size={16} /></button>
                    </td>
                  </tr>
                }) : (
                  <tr><td className="table-state" colSpan={headings.length + 1}>{itemsPage && filtered ? 'Tidak ada barang yang cocok dengan pencarian.' : 'Belum ada ' + config.singular + '.'}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {modal && <InventoryDialog {...modal} config={config} categories={categories.data} onClose={() => setModal(null)} onSaved={saved} />}
      {notice && <div className="toast">
        <span role="status"><CheckCircle2 size={20} /> {notice}</span>
        <button className="icon-button" aria-label="Tutup notifikasi" onClick={() => setNotice('')}><X size={17} /></button>
      </div>}
    </>
  )
}

