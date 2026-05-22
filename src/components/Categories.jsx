import { categories } from '../data/products'

export default function Categories({ onCategorySelect }) {
  const displayCats = categories.filter(c => c.id !== 'tat-ca')

  return (
    <section className="py-14 md:py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-8 md:mb-10">
          <div>
            <p className="text-brand-red font-bold text-sm uppercase tracking-widest mb-1">Danh mục</p>
            <h2 className="section-title">Mua theo nhu cầu</h2>
          </div>
          <button
            onClick={() => onCategorySelect('tat-ca')}
            className="hidden sm:flex items-center gap-1 text-gray-500 hover:text-brand-red font-semibold text-sm transition-colors"
          >
            Xem tất cả <span>→</span>
          </button>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3 md:gap-4">
          {displayCats.map((cat, idx) => (
            <CategoryCard
              key={cat.id}
              cat={cat}
              onSelect={() => {
                onCategorySelect(cat.id)
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
              }}
              featured={idx < 2}
            />
          ))}
        </div>

        {/* Mobile see all button */}
        <div className="mt-5 sm:hidden">
          <button
            onClick={() => onCategorySelect('tat-ca')}
            className="w-full border-2 border-gray-200 hover:border-brand-red text-gray-700 hover:text-brand-red font-bold py-3 rounded-full transition-all duration-200"
          >
            Xem tất cả sản phẩm →
          </button>
        </div>
      </div>
    </section>
  )
}

function CategoryCard({ cat, onSelect, featured }) {
  return (
    <button
      onClick={onSelect}
      className={`group relative overflow-hidden rounded-2xl transition-all duration-300 hover:scale-[1.03] hover:shadow-xl active:scale-[0.98] ${
        featured ? 'sm:col-span-2' : ''
      }`}
      aria-label={`Xem danh mục ${cat.name}`}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-90 group-hover:opacity-100 transition-opacity`} />

      {/* Decorative circle */}
      <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/5" />
      <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-white/5" />

      {/* Content */}
      <div className={`relative z-10 p-4 md:p-5 flex items-center gap-3 ${featured ? 'md:py-6' : ''}`}>
        <div className={`flex-shrink-0 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center ${
          featured ? 'w-14 h-14 text-3xl' : 'w-12 h-12 text-2xl'
        }`}>
          {cat.icon}
        </div>
        <div className="text-white text-left">
          <div className={`font-black leading-tight ${featured ? 'text-lg md:text-xl' : 'text-base'}`}>
            {cat.name}
          </div>
          <div className="text-white/70 text-xs mt-0.5 font-medium">Xem ngay →</div>
        </div>
      </div>
    </button>
  )
}
