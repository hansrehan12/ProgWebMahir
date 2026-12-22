import { useEffect, useRef, useState } from 'react'
import { LoaderCircle, Trash2, X } from 'lucide-react'
import { api, errorMessage } from './api'

export default function InventoryDialog({ mode, config, entry, categories, onClose, onSaved }) {
  const dialog = useRef(null)
  const [values, setValues] = useState(() => Object.fromEntries(
    config.fields.map(({ name }) => [name, entry?.[name] ?? '']),
  ))
  const [errors, setErrors] = useState({})
  const [problem, setProblem] = useState('')
  const [busy, setBusy] = useState(false)
  const deleting = mode === 'delete'
  const action = { add: 'Tambah', edit: 'Edit', delete: 'Hapus' }[mode]
  const entryName = entry?.nama_barang_550 ?? entry?.nama_kategori_550

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setProblem('')
    setErrors({})
    const url = entry ? config.endpoint + '/' + entry[config.id] : config.endpoint
    try {
      if (deleting) await api.delete(url)
      else if (entry) await api.put(url, values)
      else await api.post(url, values)
      onSaved(config.title + ' berhasil ' + { add: 'ditambahkan', edit: 'diperbarui', delete: 'dihapus' }[mode] + '.')
    } catch (error) {
      const fieldErrors = error.response?.data?.errors ?? {}
      setErrors(fieldErrors)
      if (!config.fields.some(({ name }) => fieldErrors[name])) setProblem(errorMessage(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <dialog ref={dialog} className="dialog" aria-labelledby="dialog-title" onCancel={(event) => {
      event.preventDefault()
      if (!busy) onClose()
    }}>
      <form onSubmit={submit}>
        <div className="dialog-heading">
          <div>
            <h2 id="dialog-title">{action} {config.title}</h2>
            <p>{deleting ? <>Hapus <strong>{entryName}</strong> dari inventaris?</> : 'Isi data di bawah ini, lalu simpan perubahan.'}</p>
          </div>
          <button type="button" className="icon-button" title="Tutup" aria-label="Tutup" disabled={busy} onClick={onClose}><X size={20} /></button>
        </div>
        {problem && <p className="form-error" role="alert">{problem}</p>}
        {!deleting && <div className="form-grid">
          {config.fields.map((field) => {
            const props = {
              id: field.name,
              value: values[field.name],
              onChange: (event) => {
                setValues({ ...values, [field.name]: event.target.value })
                setErrors((previous) => ({ ...previous, [field.name]: undefined }))
              },
              'aria-invalid': Boolean(errors[field.name]),
              'aria-describedby': errors[field.name] ? field.name + '-error' : undefined,
              required: field.kind !== 'textarea',
              disabled: busy,
            }

            return (
              <div key={field.name} className={field.wide ? 'wide field' : 'field'}>
                <label htmlFor={field.name}>{field.label}</label>
                {field.kind === 'category' ? (
                  <select {...props}>
                    <option value="">Pilih kategori</option>
                    {categories.map((category) => (
                      <option key={category.id_kategori_550} value={category.id_kategori_550}>{category.nama_kategori_550}</option>
                    ))}
                  </select>
                ) : field.kind === 'textarea' ? (
                  <textarea {...props} rows={3} maxLength={field.maxLength} placeholder="Opsional" />
                ) : (
                  <input {...props} type={field.kind ?? 'text'} min={field.kind === 'number' ? 0 : undefined}
                    max={field.max} maxLength={field.maxLength} step={field.step} placeholder={field.placeholder} />
                )}
                {errors[field.name] && <span id={field.name + '-error'} className="field-error" role="alert">{errors[field.name][0]}</span>}
              </div>
            )
          })}
        </div>}
        <div className="dialog-actions">
          <button type="button" className="button secondary" disabled={busy} onClick={onClose}>Batal</button>
          <button type="submit" className={deleting ? 'button danger' : 'button primary'} disabled={busy}>
            {busy && <LoaderCircle size={17} className="spinner" />}
            {!busy && deleting && <Trash2 size={17} />}
            {busy ? 'Memproses…' : deleting ? 'Hapus ' + config.singular : 'Simpan ' + config.singular}
          </button>
        </div>
      </form>
    </dialog>
  )
}

