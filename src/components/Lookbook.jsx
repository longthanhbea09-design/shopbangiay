import { lookbook } from '../data/products'

export default function Lookbook({ onCategorySelect }) {
  return (
    <section className="py-14 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <p className="text-brand-red font-bold text-sm uppercase tracking-widest mb-2">Phong cách</p>
          <h2 className="section-title">Mang theo phong cách của bạn</h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm md:text-base">
            Dù đi học, đi làm hay đi chơi – chúng tôi có đôi giày phù hợp cho bạn.
          </p>
        </div>

        {/* Lookbook grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {lookbook.map(item => (
            <LookbookCard
              key={item.id}
              item={item}
              onSelect={() => {
                onCategorySelect(item.filter)
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function LookbookCard({ item, onSelect }) {
  return (
    <button
      onClick={onSelect}
      className="group relative overflow-hidden rounded-2xl aspect-[3/4] md:aspect-[3/4] focus:outline-none focus:ring-2 focus:ring-brand-red focus:ring-offset-2"
      aria-label={`Xem bộ sưu tập ${item.title}`}
    >
      {/* Gradient background fallback */}
      <div className={`absolute inset-0 bg-gradient-to-br ${item.color}`} />

      {/* Background image */}
      <img
        src={item.image}
        alt={`${item.title} – Giày Giá Rẻ Miền Bắc`}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-50 group-hover:opacity-40"
        loading="lazy"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 text-white text-left">
        <h3 className="font-black text-lg md:text-xl leading-tight mb-1 text-shadow">
          {item.title}
        </h3>
        <p className="text-white/70 text-xs md:text-sm font-medium mb-3">
          {item.subtitle}
        </p>
        <div className="inline-flex items-center gap-1.5 bg-white text-gray-900 text-xs font-bold px-4 py-2 rounded-full group-hover:bg-brand-red group-hover:text-white transition-all duration-200">
          {item.cta} →
        </div>
      </div>
    </button>
  )
}
