import { useEffect, useState } from 'react'
import { getProducts, getCategories, toggleProduct, deleteProduct, createProduct, updateProduct } from '../api'

const TAG_OPTS = [
  { value: '', label: 'Không có' },
  { value: 'ban-chay', label: '🔥 Bán chạy' },
  { value: 'sale', label: '🏷️ Sale' },
  { value: 'moi', label: '✨ Hàng mới' },
]
const GENDER_OPTS = [
  { value: 'unisex', label: 'Unisex' },
  { value: 'nam', label: 'Nam' },
  { value: 'nu', label: 'Nữ' },
  { value: 'tre-em', label: 'Trẻ em' },
]
const fmt = (n) => (n || 0).toLocaleString('vi-VN') + 'đ'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [confirmDel, setConfirmDel] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 2500)
  }

  const load = async () => {
    setLoading(true)
    try {
      const [pRes, cRes] = await Promise.all([
        getProducts({ limit: 100, search, category: catFilter }),
        getCategories(),
      ])
      setProducts(pRes.data.products)
      setCategories(cRes.data)
    } catch (e) { showToast(e.message, 'error') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [search, catFilter])

  const handleToggle = async (id) => {
    try {
      await toggleProduct(id)
      setProducts(prev => prev.map(p => p._id === id ? { ...p, isActive: !p.isActive } : p))
      showToast('Đã cập nhật trạng thái')
    } catch (e) { showToast(e.message, 'error') }
  }

  const handleDelete = async () => {
    try {
      await deleteProduct(confirmDel)
      setProducts(prev => prev.filter(p => p._id !== confirmDel))
      showToast('Đã xóa sản phẩm')
    } catch (e) { showToast(e.message, 'error') }
    finally { setConfirmDel(null) }
  }

  const handleSave = async (data) => {
    try {
      if (editing?._id) {
        const res = await updateProduct(editing._id, data)
        setProducts(prev => prev.map(p => p._id === editing._id ? res.data : p))
        showToast('Đã cập nhật sản phẩm')
      } else {
        const res = await createProduct(data)
        setProducts(prev => [res.data, ...prev])
        showToast('Đã tạo sản phẩm mới')
      }
      setShowForm(false)
      setEditing(null)
    } catch (e) { showToast(e.message, 'error') }
  }

  return (
    <div className="space-y-4">
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl animate-fade-in ${toast.type === 'error' ? 'bg-red-600' : 'bg-green-600'}`}>
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text" placeholder="🔍 Tìm sản phẩm..." value={search}
          onChange={e => setSearch(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red flex-1 min-w-[180px] bg-white"
        />
        <select
          value={catFilter} onChange={e => setCatFilter(e.target.value)}
          className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-brand-red"
        >
          <option value="">Tất cả danh mục</option>
          {categories.map(c => <option key={c._id} value={c.slug}>{c.name}</option>)}
        </select>
        <button
          onClick={() => { setEditing(null); setShowForm(true) }}
          className="bg-brand-red hover:bg-red-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-all active:scale-95 flex-shrink-0"
        >
          + Thêm sản phẩm
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase w-12">#</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase">Sản phẩm</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase hidden md:table-cell">Danh mục</th>
                <th className="text-right px-4 py-3 text-xs font-bold text-gray-500 uppercase">Giá</th>
                <th className="text-center px-4 py-3 text-xs font-bold text-gray-500 uppercase hidden sm:table-cell">Tồn kho</th>
                <th className="text-center px-4 py-3 text-xs font-bold text-gray-500 uppercase hidden lg:table-cell">Đã bán</th>
                <th className="text-center px-4 py-3 text-xs font-bold text-gray-500 uppercase">Trạng thái</th>
                <th className="text-center px-4 py-3 text-xs font-bold text-gray-500 uppercase">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading && (
                <tr><td colSpan={8} className="text-center py-12 text-gray-400">Đang tải...</td></tr>
              )}
              {!loading && products.length === 0 && (
                <tr><td colSpan={8} className="text-center py-12 text-gray-400">Không có sản phẩm nào</td></tr>
              )}
              {products.map((p, i) => (
                <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-400 text-xs">{i + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.images?.[0] || `https://picsum.photos/seed/${p._id}/48/48`} alt={p.name}
                        className="w-10 h-10 rounded-lg object-cover bg-gray-100 flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-gray-900 truncate max-w-[200px]">{p.name}</div>
                        <div className="text-xs text-gray-400">{p.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                      {p.category?.name || '—'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="font-bold text-brand-red">{fmt(p.price)}</div>
                    {p.oldPrice > p.price && <div className="text-xs text-gray-400 line-through">{fmt(p.oldPrice)}</div>}
                  </td>
                  <td className="px-4 py-3 text-center hidden sm:table-cell">
                    <span className={`text-xs font-bold ${p.stock <= 5 ? 'text-red-600' : 'text-gray-700'}`}>{p.stock}</span>
                  </td>
                  <td className="px-4 py-3 text-center hidden lg:table-cell text-xs text-gray-600 font-medium">{p.sold}</td>
                  <td className="px-4 py-3 text-center">
                    <button onClick={() => handleToggle(p._id)}
                      className={`text-xs font-bold px-2.5 py-1 rounded-full transition-all ${p.isActive ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                      {p.isActive ? '✓ Hiện' : '✗ Ẩn'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1.5">
                      <button onClick={() => { setEditing(p); setShowForm(true) }}
                        className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" title="Sửa">✏️</button>
                      <button onClick={() => setConfirmDel(p._id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Xóa">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-gray-100 text-xs text-gray-400">
          Tổng: {products.length} sản phẩm
        </div>
      </div>

      {/* Form modal */}
      {showForm && (
        <ProductForm
          initial={editing}
          categories={categories}
          onSave={handleSave}
          onClose={() => { setShowForm(false); setEditing(null) }}
        />
      )}

      {/* Confirm delete */}
      {confirmDel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="text-2xl mb-3">🗑️</div>
            <h3 className="font-black text-gray-900 mb-2">Xóa sản phẩm?</h3>
            <p className="text-gray-500 text-sm mb-5">Sản phẩm sẽ bị ẩn khỏi website (không xóa hoàn toàn).</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDel(null)} className="flex-1 border border-gray-200 text-gray-700 font-semibold py-2.5 rounded-xl hover:bg-gray-50 text-sm">Hủy</button>
              <button onClick={handleDelete} className="flex-1 bg-red-600 text-white font-bold py-2.5 rounded-xl hover:bg-red-700 text-sm">Xóa</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ProductForm({ initial, categories, onSave, onClose }) {
  const [form, setForm] = useState({
    name: initial?.name || '',
    shortDescription: initial?.shortDescription || '',
    description: initial?.description || '',
    category: initial?.category?._id || initial?.category || '',
    gender: initial?.gender || 'unisex',
    price: initial?.price || '',
    oldPrice: initial?.oldPrice || '',
    stock: initial?.stock || 0,
    brand: initial?.brand || '',
    color: initial?.color || '',
    material: initial?.material || '',
    images: initial?.images?.join('\n') || '',
    sizes: initial?.sizes?.join(', ') || '',
    tags: initial?.tags || [],
    isFeatured: initial?.isFeatured || false,
    isActive: initial?.isActive ?? true,
  })

  const [saving, setSaving] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.category || !form.price) return
    setSaving(true)
    try {
      await onSave({
        ...form,
        price: Number(form.price),
        oldPrice: Number(form.oldPrice) || 0,
        stock: Number(form.stock) || 0,
        images: form.images.split('\n').map(s => s.trim()).filter(Boolean),
        sizes: form.sizes.split(',').map(s => Number(s.trim())).filter(Boolean),
      })
    } finally { setSaving(false) }
  }

  const Field = ({ label, children }) => (
    <div>
      <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5">{label}</label>
      {children}
    </div>
  )
  const Input = ({ ...props }) => (
    <input {...props} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-red" />
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-black text-gray-900">{initial ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-xl">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Tên sản phẩm *">
              <Input value={form.name} onChange={e => set('name', e.target.value)} required placeholder="Giày bóng đá ProFast X1" />
            </Field>
            <Field label="Danh mục *">
              <select value={form.category} onChange={e => set('category', e.target.value)} required
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-red bg-white">
                <option value="">Chọn danh mục</option>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </Field>
            <Field label="Giá bán (đ) *">
              <Input type="number" value={form.price} onChange={e => set('price', e.target.value)} required min={0} placeholder="199000" />
            </Field>
            <Field label="Giá gốc (đ)">
              <Input type="number" value={form.oldPrice} onChange={e => set('oldPrice', e.target.value)} min={0} placeholder="350000" />
            </Field>
            <Field label="Giới tính">
              <select value={form.gender} onChange={e => set('gender', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none bg-white">
                {GENDER_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </Field>
            <Field label="Tồn kho">
              <Input type="number" value={form.stock} onChange={e => set('stock', e.target.value)} min={0} />
            </Field>
            <Field label="Thương hiệu">
              <Input value={form.brand} onChange={e => set('brand', e.target.value)} placeholder="ProFast" />
            </Field>
            <Field label="Màu sắc">
              <Input value={form.color} onChange={e => set('color', e.target.value)} placeholder="Đen / Đỏ" />
            </Field>
          </div>
          <Field label="Chất liệu">
            <Input value={form.material} onChange={e => set('material', e.target.value)} placeholder="Da tổng hợp, đế cao su" />
          </Field>
          <Field label="Sizes (cách nhau bởi dấu phẩy)">
            <Input value={form.sizes} onChange={e => set('sizes', e.target.value)} placeholder="38, 39, 40, 41, 42, 43" />
          </Field>
          <Field label="Mô tả ngắn">
            <textarea value={form.shortDescription} onChange={e => set('shortDescription', e.target.value)} rows={2}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-red resize-none"
              placeholder="Đinh cao su, đế bám chắc..." />
          </Field>
          <Field label="Ảnh sản phẩm (mỗi URL 1 dòng)">
            <textarea value={form.images} onChange={e => set('images', e.target.value)} rows={2}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-red resize-none font-mono text-xs"
              placeholder="https://picsum.photos/seed/p1/400/500" />
          </Field>
          <Field label="Tags">
            <div className="flex flex-wrap gap-2">
              {TAG_OPTS.filter(t => t.value).map(t => (
                <label key={t.value} className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={form.tags.includes(t.value)}
                    onChange={e => set('tags', e.target.checked ? [...form.tags, t.value] : form.tags.filter(x => x !== t.value))} />
                  <span className="text-sm font-medium text-gray-700">{t.label}</span>
                </label>
              ))}
            </div>
          </Field>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isFeatured} onChange={e => set('isFeatured', e.target.checked)} />
              <span className="text-sm font-semibold text-gray-700">⭐ Nổi bật</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isActive} onChange={e => set('isActive', e.target.checked)} />
              <span className="text-sm font-semibold text-gray-700">✓ Hiển thị</span>
            </label>
          </div>
        </form>
        <div className="flex gap-3 px-6 py-4 border-t border-gray-100">
          <button type="button" onClick={onClose} className="flex-1 border border-gray-200 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 text-sm">Hủy</button>
          <button onClick={handleSubmit} disabled={saving} className="flex-1 bg-brand-red text-white font-bold py-3 rounded-xl hover:bg-red-700 text-sm disabled:opacity-60">
            {saving ? 'Đang lưu...' : (initial ? 'Cập nhật' : 'Tạo sản phẩm')}
          </button>
        </div>
      </div>
    </div>
  )
}
