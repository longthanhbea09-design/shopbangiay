import { useEffect, useState } from 'react'
import { getDashboardStats } from '../api'

const fmt = (n) => (n || 0).toLocaleString('vi-VN') + 'đ'
const fmtNum = (n) => (n || 0).toLocaleString('vi-VN')

const STATUS_LABEL = {
  pending: { label: 'Chờ xử lý', cls: 'bg-yellow-100 text-yellow-700' },
  confirmed: { label: 'Đã xác nhận', cls: 'bg-blue-100 text-blue-700' },
  shipping: { label: 'Đang giao', cls: 'bg-indigo-100 text-indigo-700' },
  completed: { label: 'Hoàn thành', cls: 'bg-green-100 text-green-700' },
  cancelled: { label: 'Đã hủy', cls: 'bg-red-100 text-red-700' },
}

export default function DashboardPage({ setPage }) {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getDashboardStats()
      .then((r) => setStats(r.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingState />
  if (error) return <ErrorState msg={error} />

  const { overview, topProducts = [], latestOrders = [], ordersByStatus = {} } = stats

  const cards = [
    { label: 'Tổng sản phẩm', value: fmtNum(overview?.totalProducts), icon: '👟', color: 'bg-blue-50 text-blue-600', border: 'border-blue-200' },
    { label: 'Tổng đơn hàng', value: fmtNum(overview?.totalOrders), icon: '📦', color: 'bg-purple-50 text-purple-600', border: 'border-purple-200' },
    { label: 'Đơn chờ xử lý', value: fmtNum(overview?.pendingOrders), icon: '⏳', color: 'bg-yellow-50 text-yellow-600', border: 'border-yellow-200', urgent: overview?.pendingOrders > 0 },
    { label: 'Doanh thu', value: fmt(overview?.revenue), icon: '💰', color: 'bg-green-50 text-green-600', border: 'border-green-200' },
    { label: 'Khách hàng', value: fmtNum(overview?.totalCustomers), icon: '👥', color: 'bg-pink-50 text-pink-600', border: 'border-pink-200' },
  ]

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
        {cards.map((c) => (
          <div key={c.label} className={`bg-white rounded-2xl p-4 border ${c.border} ${c.urgent ? 'ring-2 ring-yellow-400 ring-offset-1' : ''}`}>
            <div className={`w-10 h-10 rounded-xl ${c.color} flex items-center justify-center text-xl mb-3`}>
              {c.icon}
            </div>
            <div className="text-gray-900 font-black text-lg leading-tight">{c.value}</div>
            <div className="text-gray-500 text-xs font-medium mt-0.5">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
        {/* Top products */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="font-bold text-gray-800">🏆 Bán chạy nhất</h2>
          </div>
          <div className="divide-y divide-gray-50">
            {topProducts.length === 0 && <EmptyRow />}
            {topProducts.map((p, i) => (
              <div key={p._id} className="flex items-center gap-3 px-5 py-3">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${
                  i === 0 ? 'bg-yellow-100 text-yellow-700' :
                  i === 1 ? 'bg-gray-100 text-gray-600' :
                  i === 2 ? 'bg-orange-100 text-orange-600' : 'bg-gray-50 text-gray-400'
                }`}>{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-900 truncate">{p.name}</div>
                  <div className="text-xs text-gray-400">{p.price?.toLocaleString('vi-VN')}đ</div>
                </div>
                <div className="text-xs font-bold text-brand-red flex-shrink-0">
                  {p.sold} đã bán
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Latest orders */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="font-bold text-gray-800">🕐 Đơn hàng mới nhất</h2>
            <button onClick={() => setPage('orders')} className="text-xs text-brand-red font-semibold hover:underline">
              Xem tất cả →
            </button>
          </div>
          <div className="divide-y divide-gray-50">
            {latestOrders.length === 0 && <EmptyRow />}
            {latestOrders.map((o) => {
              const s = STATUS_LABEL[o.status] || STATUS_LABEL.pending
              return (
                <div key={o._id} className="flex items-center gap-3 px-5 py-3">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-900">{o.orderCode}</div>
                    <div className="text-xs text-gray-400">{o.customerName} · {o.phone}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-sm font-bold text-gray-900">{o.totalAmount?.toLocaleString('vi-VN')}đ</div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${s.cls}`}>{s.label}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Orders by status */}
      {Object.keys(ordersByStatus).length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <h2 className="font-bold text-gray-800 mb-4">📊 Phân bổ đơn hàng theo trạng thái</h2>
          <div className="flex flex-wrap gap-3">
            {Object.entries(ordersByStatus).map(([status, { count, revenue }]) => {
              const s = STATUS_LABEL[status]
              return (
                <div key={status} className={`flex-1 min-w-[140px] rounded-xl p-3 border ${s?.cls?.includes('yellow') ? 'bg-yellow-50 border-yellow-200' : s?.cls?.includes('green') ? 'bg-green-50 border-green-200' : s?.cls?.includes('red') ? 'bg-red-50 border-red-200' : 'bg-blue-50 border-blue-200'}`}>
                  <div className="text-xs font-semibold text-gray-600 mb-1">{s?.label || status}</div>
                  <div className="text-xl font-black text-gray-900">{count}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{revenue?.toLocaleString('vi-VN')}đ</div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

function LoadingState() {
  return (
    <div className="flex items-center justify-center h-64 text-gray-400">
      <div className="text-center">
        <div className="text-3xl mb-2 animate-spin">⏳</div>
        <div className="text-sm font-medium">Đang tải dữ liệu...</div>
      </div>
    </div>
  )
}

function ErrorState({ msg }) {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center bg-red-50 border border-red-200 rounded-2xl p-8 max-w-md">
        <div className="text-3xl mb-3">❌</div>
        <div className="font-bold text-red-700 mb-1">Không kết nối được Backend</div>
        <div className="text-red-500 text-sm">{msg}</div>
        <div className="mt-4 text-xs text-gray-500 bg-gray-100 rounded-lg p-3 text-left font-mono">
          cd backend && npm run dev
        </div>
      </div>
    </div>
  )
}

function EmptyRow() {
  return (
    <div className="px-5 py-6 text-center text-gray-400 text-sm">
      Chưa có dữ liệu. Hãy seed database trước.
    </div>
  )
}
