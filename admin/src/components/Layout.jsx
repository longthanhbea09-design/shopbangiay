import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const PAGES = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'products', label: 'Sản phẩm', icon: '👟' },
  { id: 'orders', label: 'Đơn hàng', icon: '📦' },
  { id: 'customers', label: 'Khách hàng', icon: '👥' },
  { id: 'categories', label: 'Danh mục', icon: '📁' },
]

export default function Layout({ page, setPage, children }) {
  const { user, logout } = useAuth()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const NavItem = ({ item }) => (
    <button
      onClick={() => { setPage(item.id); setMobileOpen(false) }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
        page === item.id
          ? 'bg-brand-red text-white shadow-lg shadow-brand-red/20'
          : 'text-gray-400 hover:bg-white/5 hover:text-white'
      }`}
    >
      <span className="text-xl flex-shrink-0">{item.icon}</span>
      {!collapsed && <span>{item.label}</span>}
    </button>
  )

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10 flex-shrink-0">
        <div className="w-9 h-9 bg-brand-red rounded-xl flex items-center justify-center font-black text-white text-lg flex-shrink-0">G</div>
        {!collapsed && (
          <div>
            <div className="text-white font-black text-xs leading-tight">GIÀY GIÁ RẺ</div>
            <div className="text-brand-red font-black text-xs leading-tight">ADMIN PANEL</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin">
        {PAGES.map((item) => <NavItem key={item.id} item={item} />)}
      </nav>

      {/* User + logout */}
      <div className="p-3 border-t border-white/10 flex-shrink-0">
        {!collapsed && (
          <div className="px-3 py-2 mb-2 rounded-xl bg-white/5">
            <div className="text-white text-xs font-bold truncate">{user?.name}</div>
            <div className="text-gray-500 text-[10px] truncate">{user?.email}</div>
          </div>
        )}
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-400 text-sm font-semibold transition-all"
        >
          <span>🚪</span>
          {!collapsed && 'Đăng xuất'}
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex flex-col bg-sidebar transition-all duration-300 flex-shrink-0 ${
          collapsed ? 'w-[72px]' : 'w-60'
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setMobileOpen(false)} />
          <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-sidebar flex flex-col lg:hidden shadow-2xl">
            <SidebarContent />
          </aside>
        </>
      )}

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Top bar */}
        <header className="flex items-center justify-between px-4 md:px-6 h-14 bg-white border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 text-gray-500 hover:text-gray-900">
              ☰
            </button>
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:block p-2 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {collapsed ? '→' : '←'}
            </button>
            <h1 className="font-bold text-gray-800 text-base md:text-lg">
              {PAGES.find((p) => p.id === page)?.icon} {PAGES.find((p) => p.id === page)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="http://localhost:5173"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-brand-red border border-gray-200 hover:border-brand-red rounded-lg px-3 py-1.5 transition-all"
            >
              🌐 Xem website
            </a>
            <div className="w-8 h-8 bg-brand-red rounded-full flex items-center justify-center text-white text-xs font-black">
              {user?.name?.[0] || 'A'}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
