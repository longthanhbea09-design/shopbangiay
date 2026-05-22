import { useEffect, useState } from 'react'
import { getCustomers } from '../api'

const fmt = (n) => (n || 0).toLocaleString('vi-VN') + 'đ'
const fmtDate = (d) => d ? new Date(d).toLocaleDateString('vi-VN') : '—'

export default function CustomersPage() {
  const [customers, setCustomers] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [sort, setSort] = useState('-totalSpent')
  const [selected, setSelected] = useState(null)

  const limit = 20

  const load = () => {
    setLoading(true)
    getCustomers({ page, limit, search, sort })
      .then((r) => { setCustomers(r.data.customers); setTotal(r.data.pagination?.total || 0) })
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [page, search, sort])

  const handleSearch = (e) => {
    e.preventDefault()
    setPage(1)
    setSearch(searchInput)
  }

  const totalPages = Math.ceil(total / limit)

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-wrap gap-3 items-center">
        <form onSubmit={handleSearch} className="flex gap-2 flex-1 min-w-[220px]">
          <input
            className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
            placeholder="Tìm tên, SĐT..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit" className="bg-gray-800 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-gray-700 transition-colors">
            Tìm
          </button>
        </form>
        <select
          value={sort}
          onChange={(e) => { setSort(e.target.value); setPage(1) }}
          className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
        >
          <option value="-totalSpent">Chi tiêu nhiều nhất</option>
          <option value="-totalOrders">Nhiều đơn nhất</option>
          <option value="-createdAt">Mới nhất</option>
          <option value="name">A → Z</option>
        </select>
        <div className="text-xs text-gray-500 ml-auto">{total} khách hàng</div>
      </div>

      <div className="flex gap-4">
        {/* Table */}
        <div className={`bg-white rounded-2xl border border-gray-200 overflow-hidden flex-1 min-w-0 ${selected ? 'hidden lg:block' : ''}`}>
          {loading ? (
            <div className="flex items-center justify-center h-48 text-gray-400 text-sm">Đang tải...</div>
          ) : customers.length === 0 ? (
            <div className="flex items-center justify-center h-48 text-gray-400 text-sm">Không tìm thấy khách hàng</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide">#</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Khách hàng</th>
                    <th className="text-right px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide hidden sm:table-cell">Tổng đơn</th>
                    <th className="text-right px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Chi tiêu</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide hidden md:table-cell">Địa chỉ</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide hidden lg:table-cell">Từ ngày</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {customers.map((c, i) => (
                    <tr
                      key={c._id}
                      className={`hover:bg-gray-50 cursor-pointer transition-colors ${selected?._id === c._id ? 'bg-blue-50' : ''}`}
                      onClick={() => setSelected(selected?._id === c._id ? null : c)}
                    >
                      <td className="px-4 py-3 text-gray-400 text-xs">{(page - 1) * limit + i + 1}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-brand-red flex items-center justify-center text-white text-xs font-black flex-shrink-0">
                            {c.name?.[0]?.toUpperCase() || '?'}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900 text-xs">{c.name}</div>
                            <div className="text-gray-400 text-[11px]">{c.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right hidden sm:table-cell">
                        <span className="text-xs font-bold text-gray-800">{c.totalOrders || 0}</span>
                        <span className="text-gray-400 text-[11px] ml-1">đơn</span>
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-xs text-gray-900">{fmt(c.totalSpent)}</td>
                      <td className="px-4 py-3 hidden md:table-cell text-gray-500 text-xs max-w-[200px] truncate">{c.address || '—'}</td>
                      <td className="px-4 py-3 hidden lg:table-cell text-gray-400 text-xs">{fmtDate(c.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
              <button
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
                className="text-xs font-semibold px-3 py-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition-colors"
              >
                ← Trước
              </button>
              <span className="text-xs text-gray-500">Trang {page}/{totalPages}</span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage(page + 1)}
                className="text-xs font-semibold px-3 py-1.5 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition-colors"
              >
                Tiếp →
              </button>
            </div>
          )}
        </div>

        {/* Customer detail */}
        {selected && (
          <div className="bg-white rounded-2xl border border-gray-200 w-full lg:w-72 flex-shrink-0 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <h3 className="font-bold text-gray-800 text-sm">Thông tin khách hàng</h3>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-700 text-lg leading-none">×</button>
            </div>
            <div className="p-4 space-y-4 overflow-y-auto max-h-[calc(100vh-220px)]">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-brand-red flex items-center justify-center text-white text-2xl font-black mx-auto mb-2">
                  {selected.name?.[0]?.toUpperCase() || '?'}
                </div>
                <div className="font-bold text-gray-900">{selected.name}</div>
                <div className="text-gray-500 text-xs mt-0.5">{selected.phone}</div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <div className="text-xl font-black text-gray-900">{selected.totalOrders || 0}</div>
                  <div className="text-[11px] text-gray-500 mt-0.5">Đơn hàng</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <div className="text-sm font-black text-gray-900">{fmt(selected.totalSpent)}</div>
                  <div className="text-[11px] text-gray-500 mt-0.5">Chi tiêu</div>
                </div>
              </div>

              {selected.address && (
                <div>
                  <div className="text-xs text-gray-500 mb-1">Địa chỉ</div>
                  <div className="text-sm text-gray-800">{selected.address}</div>
                </div>
              )}

              {selected.email && (
                <div>
                  <div className="text-xs text-gray-500 mb-1">Email</div>
                  <div className="text-sm text-gray-800">{selected.email}</div>
                </div>
              )}

              <div>
                <div className="text-xs text-gray-500 mb-1">Khách hàng từ</div>
                <div className="text-sm text-gray-800">{fmtDate(selected.createdAt)}</div>
              </div>

              <div>
                <div className="text-xs text-gray-500 mb-1">Đơn hàng gần nhất</div>
                <div className="text-sm text-gray-800">{fmtDate(selected.lastOrderAt)}</div>
              </div>

              <a
                href={`tel:${selected.phone}`}
                className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors w-full"
              >
                📞 Gọi điện
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
