import { SITE_CONFIG } from '../data/products'

export default function Footer({ onContactClick }) {
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="bg-brand-dark text-white">
      {/* Main footer */}
      <div className="container mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-brand-red rounded-xl flex items-center justify-center text-xl font-black text-white flex-shrink-0">
                G
              </div>
              <div>
                <div className="font-black text-sm leading-none">GIÀY GIÁ RẺ</div>
                <div className="font-black text-sm leading-none text-brand-red">MIỀN BẮC</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Chuyên giày thể thao, sneaker, giày bóng đá, giày chạy bộ giá tốt. Giao hàng toàn miền Bắc.
            </p>
            {/* Social links */}
            <div className="flex gap-2">
              <SocialBtn href={SITE_CONFIG.facebook} emoji="📘" label="Facebook" />
              <SocialBtn href={SITE_CONFIG.zalo} emoji="💬" label="Zalo" />
              <SocialBtn href={SITE_CONFIG.tiktok} emoji="🎵" label="TikTok" />
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest mb-5 text-white">Menu nhanh</h4>
            <ul className="space-y-2.5">
              {[
                'Trang chủ',
                'Giày nam',
                'Giày nữ',
                'Giày trẻ em',
                'Giày bóng đá',
                'Giày chạy bộ',
                'Sneaker',
                'Hàng sale 🔥',
              ].map(item => (
                <li key={item}>
                  <button className="text-gray-400 hover:text-white text-sm font-medium transition-colors hover:translate-x-1 transform inline-block">
                    → {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest mb-5 text-white">Chính sách</h4>
            <ul className="space-y-2.5">
              {[
                { icon: '🔄', text: 'Đổi size trong 7 ngày' },
                { icon: '🚚', text: 'Giao hàng toàn miền Bắc' },
                { icon: '💳', text: 'Thanh toán khi nhận hàng' },
                { icon: '🛡️', text: 'Bảo hành 1 tháng' },
                { icon: '📦', text: 'Đóng gói cẩn thận' },
                { icon: '✅', text: 'Kiểm hàng trước khi nhận' },
              ].map(p => (
                <li key={p.text} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                  <span>{p.icon}</span>
                  <span>{p.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest mb-5 text-white">Liên hệ</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-white text-sm font-medium transition-colors"
                >
                  📞 {SITE_CONFIG.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-white text-sm font-medium transition-colors"
                >
                  📧 {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm font-medium">
                <span className="mt-0.5">📍</span>
                <span>{SITE_CONFIG.address}</span>
              </li>
            </ul>

            {/* Contact CTA */}
            <div className="mt-5 space-y-2">
              <a
                href={SITE_CONFIG.zalo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-bold py-2.5 px-4 rounded-full transition-all duration-200 active:scale-95"
              >
                💬 Nhắn Zalo ngay
              </a>
              <a
                href={SITE_CONFIG.messenger}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold py-2.5 px-4 rounded-full transition-all duration-200 active:scale-95"
              >
                💬 Nhắn Messenger
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-gray-500 text-xs font-medium">
          <p>© {year} Giày Giá Rẻ Miền Bắc. Tất cả quyền được bảo lưu.</p>
          <p className="text-center">
            Thiết kế bởi{' '}
            <span className="text-brand-red font-bold">Giày Giá Rẻ Miền Bắc</span>
            {' '}· giaygiaremienbac.vn
          </p>
        </div>
      </div>

      {/* Floating Zalo button on mobile */}
      <a
        href={SITE_CONFIG.zalo}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-4 z-40 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-2xl transition-all duration-200 active:scale-95 md:hidden"
        aria-label="Chat Zalo"
        style={{ boxShadow: '0 4px 20px rgba(0,200,100,0.4)' }}
      >
        💬
      </a>
    </footer>
  )
}

function SocialBtn({ href, emoji, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 bg-white/10 hover:bg-brand-red rounded-xl flex items-center justify-center transition-all duration-200 active:scale-95"
      aria-label={label}
      title={label}
    >
      <span className="text-base">{emoji}</span>
    </a>
  )
}
