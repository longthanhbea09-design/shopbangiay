import { SITE_CONFIG } from '../data/products'

export default function HeroBanner({ onViewProducts }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-brand-dark"
      style={{
        background: 'linear-gradient(135deg, #0A0A0A 0%, #1a0505 40%, #0A0A0A 100%)',
      }}
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large circle */}
        <div
          className="absolute -right-32 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #E31837 0%, transparent 70%)' }}
        />
        {/* Small circle */}
        <div
          className="absolute -left-20 bottom-20 w-72 h-72 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #FF6B35 0%, transparent 70%)' }}
        />
        {/* Diagonal stripes pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
            backgroundSize: '20px 20px',
          }}
        />
        {/* Top red bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-brand-red" />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-8 lg:px-12 py-20 md:py-28 grid lg:grid-cols-[43%_57%] gap-8 lg:gap-6 items-center">
        {/* Left: Text content */}
        <div className="text-white order-2 lg:order-1">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-red/20 border border-brand-red/40 text-brand-red text-xs font-bold px-4 py-2 rounded-full mb-6 tracking-wider uppercase">
            <span className="w-1.5 h-1.5 bg-brand-red rounded-full animate-pulse-slow" />
            Giày thể thao số 1 miền Bắc
          </div>

          {/* Main headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-black leading-none tracking-tight mb-4 md:mb-6 text-shadow">
            Giày thể thao
            <br />
            <span className="text-brand-red">giá tốt</span> cho
            <br />
            mọi người
          </h1>

          {/* Sub headline */}
          <p className="text-gray-300 text-lg md:text-xl font-medium mb-8 leading-relaxed max-w-lg">
            Đẹp – Bền – Dễ phối
            <br />
            <span className="text-white font-semibold">Giao hàng toàn miền Bắc 🚚</span>
          </p>

          {/* Stats row */}
          <div className="flex items-center gap-6 md:gap-8 mb-8 md:mb-10">
            {[
              { num: '500+', label: 'Sản phẩm' },
              { num: '10K+', label: 'Khách hàng' },
              { num: '4.8★', label: 'Đánh giá' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="text-2xl md:text-3xl font-black text-white">{s.num}</div>
                <div className="text-gray-400 text-xs font-medium mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 md:gap-4">
            <button
              onClick={onViewProducts}
              className="bg-brand-red hover:bg-brand-red-dark text-white font-bold text-base px-7 py-3.5 rounded-full transition-all duration-200 active:scale-95 shadow-lg shadow-brand-red/30 hover:shadow-brand-red/50"
            >
              Xem sản phẩm →
            </button>
            <a
              href={SITE_CONFIG.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border-2 border-white/30 hover:border-white text-white font-bold text-base px-7 py-3.5 rounded-full transition-all duration-200 active:scale-95 hover:bg-white/10"
            >
              💬 Nhận tư vấn size
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center gap-4 mt-8 text-gray-400 text-sm">
            <span className="flex items-center gap-1.5">✅ Đổi size miễn phí 7 ngày</span>
            <span className="flex items-center gap-1.5">✅ Giao nhanh 1-3 ngày</span>
            <span className="flex items-center gap-1.5">✅ Giá tốt bảo đảm</span>
          </div>
        </div>

        {/* Right: Hero image */}
        <div className="order-1 lg:order-2 flex items-center justify-center lg:justify-end">
          <div className="relative w-full max-w-sm sm:max-w-lg lg:max-w-none">
            {/* Outer glow – larger and stronger */}
            <div
              className="absolute -inset-6 rounded-[2.5rem] opacity-40 blur-3xl pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at center, #E31837 0%, transparent 70%)' }}
            />
            {/* Second subtle glow ring */}
            <div
              className="absolute -inset-1 rounded-[2.5rem] opacity-20 blur-xl pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 30% 60%, #FF6B35, transparent)' }}
            />

            {/* Image container – no inner padding, image fills edge-to-edge */}
            <div
              className="relative overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl shadow-black/60"
              style={{ background: 'linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0))' }}
            >
              <img
                src="https://picsum.photos/seed/ggrm-hero/680/580"
                alt="Giày thể thao chất lượng cao giá tốt tại Giày Giá Rẻ Miền Bắc"
                className="w-full object-cover block"
                style={{ aspectRatio: '17/13', minHeight: '320px' }}
                loading="eager"
              />

              {/* Subtle inner vignette overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(to bottom, transparent 55%, rgba(0,0,0,0.35) 100%)' }}
              />

              {/* Badge "Giảm đến 50%" – top left, scale up */}
              <div className="absolute top-5 left-5 sm:top-7 sm:left-7 bg-brand-red text-white rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3 shadow-2xl shadow-brand-red/40">
                <div className="text-[11px] sm:text-sm font-semibold opacity-90 tracking-wide">Giảm đến</div>
                <div className="text-3xl sm:text-4xl font-black leading-none">50%</div>
              </div>

              {/* Rating badge – top right */}
              <div className="absolute top-5 right-5 sm:top-7 sm:right-7 bg-black/55 backdrop-blur-md text-white rounded-xl px-3 py-2 border border-white/10 shadow-lg">
                <div className="text-yellow-400 text-sm font-bold tracking-wide">★ 4.8</div>
                <div className="text-white/70 text-[11px] font-medium">2.4K đánh giá</div>
              </div>

              {/* Floating product card – bottom right, larger */}
              <div className="absolute bottom-5 right-5 sm:bottom-7 sm:right-7 bg-white rounded-2xl p-3 sm:p-4 shadow-2xl flex items-center gap-3 min-w-[160px] sm:min-w-[210px]">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-100 rounded-xl flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0">
                  👟
                </div>
                <div>
                  <div className="text-gray-500 text-[10px] sm:text-xs font-semibold uppercase tracking-wide mb-0.5">Bán chạy #1</div>
                  <div className="text-gray-900 text-xs sm:text-sm font-bold leading-tight">Sneaker Basic</div>
                  <div className="text-brand-red font-black text-base sm:text-lg mt-0.5">199.000đ</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-500 text-xs font-medium animate-bounce">
        <span>Cuộn xuống</span>
        <span>↓</span>
      </div>
    </section>
  )
}
