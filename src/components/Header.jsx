import { useState, useEffect, useRef } from 'react'
import { useCart } from '../context/CartContext'
import { SearchIcon, CartIcon, MenuIcon, CloseIcon, PhoneIcon } from './Icons'
import { SITE_CONFIG, categories } from '../data/products'

const navLinks = [
  { label: 'Trang chủ', id: 'home' },
  { label: 'Nam', id: 'nam' },
  { label: 'Nữ', id: 'nu' },
  { label: 'Trẻ em', id: 'tre-em' },
  { label: 'Bóng đá', id: 'bong-da' },
  { label: 'Chạy bộ', id: 'chay-bo' },
  { label: 'Sneaker', id: 'sneaker' },
  { label: 'Sale 🔥', id: 'sale' },
  { label: 'Liên hệ', id: 'contact' },
]

export default function Header({ onCategorySelect, onContactClick, searchQuery, onSearchChange }) {
  const { cartCount, setIsCartOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const searchRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
        setSearchOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus()
    }
  }, [searchOpen])

  const handleNavClick = (id) => {
    setMobileMenuOpen(false)
    if (id === 'home') {
      onCategorySelect('tat-ca')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (id === 'contact') {
      onContactClick()
    } else {
      onCategorySelect(id)
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/95 backdrop-blur-md shadow-2xl py-0'
          : 'bg-black py-1'
      }`}>
        {/* Top bar - hidden on mobile */}
        {!scrolled && (
          <div className="hidden lg:flex items-center justify-between bg-brand-red/90 px-6 py-1.5 text-white text-xs font-medium">
            <span>🚚 Giao hàng toàn miền Bắc – Đổi size trong 7 ngày miễn phí</span>
            <a href={`tel:${SITE_CONFIG.phone}`} className="flex items-center gap-1.5 hover:text-yellow-200 transition-colors">
              <PhoneIcon size={14} />
              Hotline: {SITE_CONFIG.phone}
            </a>
          </div>
        )}

        <div className="flex items-center justify-between px-4 md:px-6 lg:px-8 h-14 md:h-16">
          {/* Logo */}
          <button
            onClick={() => { onCategorySelect('tat-ca'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            className="flex items-center gap-2 group flex-shrink-0"
          >
            <div className="w-9 h-9 bg-brand-red rounded-lg flex items-center justify-center text-lg font-black text-white group-hover:bg-brand-red-dark transition-colors">
              G
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-black text-sm leading-none tracking-wide">GIÀY GIÁ RẺ</div>
              <div className="text-brand-red font-black text-sm leading-none tracking-wide">MIỀN BẮC</div>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-gray-300 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150 whitespace-nowrap ${
                  link.id === 'sale' ? 'text-orange-400 hover:text-orange-300' : ''
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-1">
            {/* Search */}
            <div className="relative">
              {searchOpen ? (
                <div className="flex items-center gap-2 bg-white rounded-full px-3 py-1.5 animate-fade-in">
                  <SearchIcon size={16} />
                  <input
                    ref={searchRef}
                    type="text"
                    placeholder="Tìm sản phẩm..."
                    value={searchQuery}
                    onChange={e => onSearchChange(e.target.value)}
                    className="text-gray-900 text-sm font-medium outline-none w-36 md:w-48 bg-transparent"
                    onKeyDown={e => {
                      if (e.key === 'Escape') { setSearchOpen(false); onSearchChange('') }
                      if (e.key === 'Enter') {
                        setSearchOpen(false)
                        document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
                      }
                    }}
                  />
                  <button onClick={() => { setSearchOpen(false); onSearchChange('') }} className="text-gray-400 hover:text-gray-700">
                    <CloseIcon size={16} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="w-10 h-10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                  aria-label="Tìm kiếm"
                >
                  <SearchIcon size={20} />
                </button>
              )}
            </div>

            {/* Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative w-10 h-10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              aria-label="Giỏ hàng"
            >
              <CartIcon size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-brand-red text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-black">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>

            {/* CTA button - desktop */}
            <a
              href={SITE_CONFIG.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-bold px-4 py-2 rounded-full transition-all duration-200 active:scale-95 ml-1"
            >
              💬 Tư vấn ngay
            </a>

            {/* Hamburger - mobile */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-colors ml-1"
              aria-label="Mở menu"
            >
              {mobileMenuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          {/* Drawer */}
          <div className="absolute top-0 left-0 bottom-0 w-72 bg-black flex flex-col shadow-2xl animate-slide-in-left overflow-y-auto">
            {/* Drawer header */}
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <div>
                <div className="text-white font-black text-base">GIÀY GIÁ RẺ MIỀN BẮC</div>
                <div className="text-gray-400 text-xs mt-0.5">Giày thể thao giá tốt</div>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="text-gray-400 hover:text-white p-1">
                <CloseIcon size={22} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 py-4">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full text-left px-6 py-3.5 font-semibold transition-all hover:bg-white/10 hover:text-white flex items-center justify-between ${
                    link.id === 'sale'
                      ? 'text-orange-400 hover:text-orange-300'
                      : 'text-gray-300'
                  }`}
                >
                  {link.label}
                  {link.id !== 'home' && link.id !== 'contact' && (
                    <span className="text-gray-600 text-xs">›</span>
                  )}
                </button>
              ))}
            </nav>

            {/* Bottom CTA */}
            <div className="p-5 border-t border-white/10 space-y-3">
              <a
                href={SITE_CONFIG.zalo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-brand-red text-white font-bold py-3 px-6 rounded-full w-full text-sm"
              >
                💬 Nhắn Zalo tư vấn
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="flex items-center justify-center gap-2 border border-white/20 text-white font-semibold py-3 px-6 rounded-full w-full text-sm hover:bg-white/10 transition-colors"
              >
                📞 {SITE_CONFIG.phone}
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-in-left {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-left { animation: slide-in-left 0.28s cubic-bezier(0.4,0,0.2,1); }
      `}</style>
    </>
  )
}
