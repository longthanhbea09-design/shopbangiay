import { useState, useMemo } from 'react'
import ProductCard from './ProductCard'
import { products, categories, priceFilters, allSizes } from '../data/products'
import { SearchIcon } from './Icons'

function matchesPrice(price, filterId) {
  if (filterId === 'all') return true
  if (filterId === 'under200') return price < 200000
  if (filterId === '200to300') return price >= 200000 && price <= 300000
  if (filterId === '300to500') return price > 300000 && price <= 500000
  if (filterId === 'over500') return price > 500000
  return true
}

export default function ProductGrid({ activeCategory, searchQuery, onCategoryChange }) {
  const [priceFilter, setPriceFilter] = useState('all')
  const [sizeFilter, setSizeFilter] = useState(null)
  const [sortBy, setSortBy] = useState('default')

  const displayCategories = categories

  const filtered = useMemo(() => {
    let list = products.filter(p => {
      const catMatch =
        activeCategory === 'tat-ca' || p.categories.includes(activeCategory)
      const priceMatch = matchesPrice(p.price, priceFilter)
      const sizeMatch = !sizeFilter || p.sizes.includes(sizeFilter)
      const searchMatch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      return catMatch && priceMatch && sizeMatch && searchMatch
    })

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    else if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    else if (sortBy === 'reviews') list = [...list].sort((a, b) => b.reviewCount - a.reviewCount)
    return list
  }, [activeCategory, priceFilter, sizeFilter, searchQuery, sortBy])

  const resetFilters = () => {
    setPriceFilter('all')
    setSizeFilter(null)
    setSortBy('default')
  }

  const hasActiveFilters = priceFilter !== 'all' || sizeFilter !== null || sortBy !== 'default'

  return (
    <section id="products" className="py-14 md:py-20 bg-gray-50" style={{ scrollMarginTop: '72px' }}>
      <div className="container mx-auto px-4 md:px-8">
        {/* Section header */}
        <div className="flex items-end justify-between mb-6 md:mb-8">
          <div>
            <p className="text-brand-red font-bold text-sm uppercase tracking-widest mb-1">Sản phẩm</p>
            <h2 className="section-title">Bán chạy nhất</h2>
          </div>
          {/* Sort - desktop */}
          <div className="hidden md:flex items-center gap-2">
            <span className="text-gray-500 text-sm font-medium">Sắp xếp:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="text-sm font-semibold border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:border-brand-red cursor-pointer"
            >
              <option value="default">Mặc định</option>
              <option value="price-asc">Giá tăng dần</option>
              <option value="price-desc">Giá giảm dần</option>
              <option value="rating">Đánh giá cao</option>
              <option value="reviews">Bán chạy nhất</option>
            </select>
          </div>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-5">
          {displayCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-brand-dark text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-2xl p-4 mb-6 flex flex-wrap gap-3 items-center shadow-sm border border-gray-100">
          {/* Price filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-gray-500 text-xs font-bold uppercase tracking-wide flex-shrink-0">Giá:</span>
            {priceFilters.map(pf => (
              <button
                key={pf.id}
                onClick={() => setPriceFilter(pf.id)}
                className={`text-xs font-bold px-3 py-1.5 rounded-full border transition-all ${
                  priceFilter === pf.id
                    ? 'bg-brand-red text-white border-brand-red'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-brand-red hover:text-brand-red'
                }`}
              >
                {pf.label}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-px h-6 bg-gray-200" />

          {/* Size filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-gray-500 text-xs font-bold uppercase tracking-wide flex-shrink-0">Size:</span>
            {allSizes.filter(s => s >= 35).map(size => (
              <button
                key={size}
                onClick={() => setSizeFilter(sizeFilter === size ? null : size)}
                className={`w-8 h-8 text-xs font-bold rounded-lg border transition-all ${
                  sizeFilter === size
                    ? 'bg-brand-dark text-white border-brand-dark'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-brand-red hover:text-brand-red'
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          {/* Sort mobile */}
          <div className="md:hidden flex items-center gap-2 ml-auto">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="text-xs font-semibold border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none cursor-pointer"
            >
              <option value="default">Sắp xếp</option>
              <option value="price-asc">Giá tăng dần</option>
              <option value="price-desc">Giá giảm dần</option>
              <option value="rating">Đánh giá cao</option>
            </select>
          </div>

          {/* Reset button */}
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="text-xs font-bold text-brand-red hover:underline ml-auto flex-shrink-0"
            >
              Xóa bộ lọc ×
            </button>
          )}
        </div>

        {/* Active search indicator */}
        {searchQuery && (
          <div className="mb-4 flex items-center gap-2 text-sm text-gray-600 font-medium">
            <SearchIcon size={15} />
            Kết quả tìm kiếm cho "<span className="font-bold text-gray-900">{searchQuery}</span>"
            <span className="text-gray-400">– {filtered.length} sản phẩm</span>
          </div>
        )}

        {/* Product grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">Không tìm thấy sản phẩm</h3>
            <p className="text-gray-500 mb-6">Thử tìm kiếm với từ khóa khác hoặc xóa bộ lọc</p>
            <button onClick={resetFilters} className="btn-primary">
              Xem tất cả sản phẩm
            </button>
          </div>
        ) : (
          <>
            <div className="text-sm text-gray-500 font-medium mb-4">
              Hiển thị <span className="font-bold text-gray-800">{filtered.length}</span> sản phẩm
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
