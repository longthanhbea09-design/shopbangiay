import { useEffect, useState } from 'react'
import { getOrders, updateOrderStatus, deleteOrder } from '../api'

const STATUS = {
  pending:   { label: 'Chờ xử lý',   cls: 'bg-yellow-100 text-yellow-700' },
  confirmed: { label: 'Đã xác nhận', cls: 'bg-blue-100 text-blue-700' },
  shipping:  { label: 'Đang giao',   cls: 'bg-indigo-100 text-indigo-700' },
  completed: { label: 'Hoàn thành',  cls: 'bg-green-100 text-green-700' },
  cancelled: { label: 'Đã hủy',      cls: 'bg-red-100 text-red-700' },
}

const STATUS_FLOW = ['pending', 'confirmed', 'shipping', 'completed', 'cancelled']

const fmt = (n) => (n || 0).toLocaleString('vi-VN') + 'đ'
const fmtDate = (d) => d ? new Date(d).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('')
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [selected, setSelected] = useState(null)
  const [updating, setUpdating] = useState(null)
  const [toast, setToast] = useState('')

  const limit = 15

  const load = () => {
    setLoading(true)
    const params = { page, limit, status: statusFilter, search }
    getOrders(params)
      .then((r) => { setOrders(r.data.orders); setTotal(r.data.pagination?.total || 0) })
      .catch((e) => showToast('❌ ' + e.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [page, statusFilter, search])

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    setPage(1)
    setSearch(searchInput)
  }

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdating(orderId)
    try {
      await updateOrderStatus(orderId, newStatus)
      showToast('✅ Cập nhật trạng thái thành công')
      load()
      if (selected?._id === orderId) setSelected((s) => ({ ...s, status: newStatus }))
    } catch (e) {
      showToast('❌ ' + e.message)
    } finally {
      setUpdating(null)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Xác nhận xóa đơn hàng này?')) return
    try {
      await deleteOrder(id)
      showToast('✅ Đã xóa đơn hàng')
      if (selected?._id === id) setSelected(null)
      load()
    } catch (e) {
      showToast('❌ ' + e.message)
    }
  }

  const totalPages = Math.ceil(total / limit)

  return (
    <div className="space-y-4">
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-gray-800 text-white text-sm font-semibold px-4 py-3 rounded-xl shadow-xl">
          {toast}
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-wrap gap-3 items-center">
        <form onSubmit={handleSearch} className="flex gap-2 flex-1 min-w-[220px]">
          <input
            className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-blue-400"
            placeholder="Tìm mã đơn, tên, SĐT..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit" className="bg-gray-800 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-gray-700 transition-colors">
            Tìm
          </button>
        </form>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => { setStatusFilter(''); setPage(1) }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${statusFilter === '' ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}
          >
            Tất cả
          </button>
          {Object.entries(STATUS).map(([key, s]) => (
            <button
              key={key}
              onClick={() => { setStatusFilter(key); setPage(1) }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${statusFilter === key ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="text-xs text-gray-500 ml-auto">{total} đơn hàng</div>
      </div>

      <div className="flex gap-4">
        {/* Orders table */}
        <div className={`bg-white rounded-2xl border border-gray-200 overflow-hidden flex-1 min-w-0 transition-all ${selected ? 'hidden lg:block lg:w-auto' : ''}`}>
          {loading ? (
            <div className="flex items-center justify-center h-48 text-gray-400 text-sm">Đang tải...</div>
          ) : orders.length === 0 ? (
            <div className="flex items-center justify-center h-48 text-gray-400 text-sm">Không có đơn hàng nào</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Mã đơn</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Khách hàng</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide hidden sm:table-cell">Ngày đặt</th>
                    <th className="text-right px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Tổng tiền</th>
                    <th className="text-center px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Trạng thái</th>
                    <th className="text-center px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.map((o) => {
                    const s = STATUS[o.status] || STATUS.pending
                    return (
                      <tr
                        key={o._id}
                        className={`hover:bg-gray-50 cursor-pointer transition-colors ${selected?._id === o._id ? 'bg-blue-50' : ''}`}
                        onClick={() => setSelected(selected?._id === o._id ? null : o)}
                      >
                        <td className="px-4 py-3 font-mono text-xs font-bold text-gray-900">{o.orderCode}</td>
                        <td className="px-4 py-3">
                          <div className="font-semibold text-gray-900 text-xs">{o.customerName}</div>
                          <div className="text-gray-400 text-[11px]">{o.phone}</div>
                        </td>
                        <td className="px-4 py-3 text-gray-500 text-xs hidden sm:table-cell">{fmtDate(o.createdAt)}</td>
                        <td className="px-4 py-3 text-right font-bold text-gray-900 text-xs">{fmt(o.totalAmount)}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${s.cls}`}>{s.label}</span>
                        </td>
                        <td className="px-4 py-3 text-center" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-center gap-1">
                            <select
                              value={o.status}
                              onChange={(e) => handleStatusChange(o._id, e.target.value)}
                              disabled={updating === o._id}
                              className="text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:border-blue-400 disabled:opacity-50"
                            >
                              {STATUS_FLOW.map((st) => (
                                <option key={st} value={st}>{STATUS[st].label}</option>
                              ))}
                            </select>
                            <button
                              onClick={() => handleDelete(o._id)}
                              className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Xóa"
                            >
                              🗑
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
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

        {/* Order detail panel */}
        {selected && <OrderDetail order={selected} onClose={() => setSelected(null)} onStatusChange={handleStatusChange} updating={updating} />}
      </div>
    </div>
  )
}

function OrderDetail({ order, onClose, onStatusChange, updating }) {
  const s = STATUS[order.status] || STATUS.pending
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden w-full lg:w-80 flex-shrink-0">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <h3 className="font-bold text-gray-800 text-sm">Chi tiết đơn hàng</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-lg leading-none">×</button>
      </div>
      <div className="p-4 space-y-4 text-sm overflow-y-auto max-h-[calc(100vh-220px)]">
        <div>
          <div className="text-xs text-gray-500 mb-1">Mã đơn</div>
          <div className="font-mono font-bold text-gray-900">{order.orderCode}</div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-xs text-gray-500 mb-1">Khách hàng</div>
            <div className="font-semibold text-gray-900 text-xs">{order.customerName}</div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">SĐT</div>
            <div className="font-semibold text-gray-900 text-xs">{order.phone}</div>
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-500 mb-1">Địa chỉ</div>
          <div className="text-gray-800 text-xs">{order.address}</div>
        </div>
        {order.note && (
          <div>
            <div className="text-xs text-gray-500 mb-1">Ghi chú</div>
            <div className="text-gray-800 text-xs bg-gray-50 rounded-lg p-2">{order.note}</div>
          </div>
        )}
        <div>
          <div className="text-xs text-gray-500 mb-2">Sản phẩm</div>
          <div className="space-y-2">
            {(order.items || []).map((item, i) => (
              <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-xl p-2">
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-gray-900 truncate">{item.name}</div>
                  <div className="text-[11px] text-gray-500">Size {item.size} · SL: {item.quantity}</div>
                </div>
                <div className="text-xs font-bold text-gray-900 flex-shrink-0">{(item.price * item.quantity).toLocaleString('vi-VN')}đ</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="text-xs text-gray-500">Tổng tiền</div>
          <div className="font-black text-gray-900">{(order.totalAmount || 0).toLocaleString('vi-VN')}đ</div>
        </div>
        <div>
          <div className="text-xs text-gray-500 mb-2">Trạng thái</div>
          <div className="flex gap-2 items-center">
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${s.cls}`}>{s.label}</span>
            <select
              value={order.status}
              onChange={(e) => onStatusChange(order._id, e.target.value)}
              disabled={updating === order._id}
              className="flex-1 text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-blue-400 disabled:opacity-50"
            >
              {Object.entries(STATUS).map(([key, st]) => (
                <option key={key} value={key}>{st.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
