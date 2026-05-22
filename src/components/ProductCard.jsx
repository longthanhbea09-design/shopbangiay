import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { StarIcon } from './Icons'
import { SITE_CONFIG } from '../data/products'

const TAG_CONFIG = {
  'ban-chay': { label: 'Bán chạy', cls: 'bg-brand-red' },
  sale: { label: 'SALE', cls: 'bg-orange-500' },
  moi: { label: 'Hàng mới', cls: 'bg-green-600' },
}

function formatPrice(price) {
  return price.toLocaleString('vi-VN') + 'đ'
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState(null)
  const [toast, setToast] = useState(null)
  const [imgError, setImgError] = useState(false)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 2200)
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      showToast('Vui lòng chọn size!', 'warn')
      return
    }
    addToCart(product, selectedSize)
    showToast(`Đã thêm vào giỏ hàng!`)
  }

  const handleBuyNow = () => {
    const sizeText = selectedSize ? `Size: ${selectedSize}` : 'Chưa chọn size'
    const msg = encodeURIComponent(
      `Xin chào shop, mình muốn mua:\n🛒 ${product.name}\n📏 ${sizeText}\n💰 Giá: ${formatPrice(product.price)}`
    )
    window.open(`${SITE_CONFIG.zalo}?message=${msg}`, '_blank')
  }

  const tag = TAG_CONFIG[product.tag]

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
      {/* Toast notification */}
      {toast && (
        <div className={`absolute top-2 left-2 right-2 z-20 rounded-xl px-3 py-2 text-white text-xs font-bold text-center shadow-lg animate-fade-in ${
          toast.type === 'warn' ? 'bg-orange-500' : 'bg-green-600'
        }`}>
          {toast.msg}
        </div>
      )}

      {/* Image container */}
      <div className="relative overflow-hidden bg-gray-50" style={{ aspectRatio: '4/5' }}>
        {/* Tag badge */}
        {tag && (
          <div className={`absolute top-2.5 left-2.5 z-10 ${tag.cls} text-white text-[10px] font-black px-2.5 py-1 rounded-lg shadow uppercase tracking-wide`}>
            {tag.label}
          </div>
        )}
        {/* Discount badge */}
        {product.discount > 0 && (
          <div className="absolute top-2.5 right-2.5 z-10 bg-black text-white text-[10px] font-black px-2 py-1 rounded-lg shadow">
            -{product.discount}%
          </div>
        )}
        <img
          src={imgError ? `https://picsum.photos/seed/fallback-${product.id}/400/500` : product.image}
          alt={`${product.name} – giày thể thao giá tốt tại Giày Giá Rẻ Miền Bắc`}
          className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
          loading="lazy"
          onError={() => setImgError(true)}
        />
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-3 md:p-4 gap-2">
        {/* Product name */}
        <h3 className="font-bold text-gray-900 text-sm leading-snug line-clamp-2 flex-shrink-0">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <div className="flex">
            {[1,2,3,4,5].map(i => (
              <StarIcon key={i} filled={i <= Math.round(product.rating)} size={12} />
            ))}
          </div>
          <span className="text-gray-500 text-[11px] font-medium">({product.reviewCount})</span>
        </div>

        {/* Prices */}
        <div className="flex items-baseline gap-2 flex-shrink-0">
          <span className="text-brand-red font-black text-base md:text-lg">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-gray-400 line-through text-xs font-medium">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Size selector */}
        <div className="flex-shrink-0">
          <div className="text-gray-500 text-[11px] font-semibold mb-1.5 uppercase tracking-wide">
            Chọn size:
          </div>
          <div className="flex flex-wrap gap-1">
            {product.sizes.map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                className={`min-w-[32px] h-7 px-1.5 rounded-lg text-xs font-bold border transition-all duration-150 ${
                  selectedSize === size
                    ? 'bg-brand-dark text-white border-brand-dark scale-110'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-brand-red hover:text-brand-red'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-auto pt-1 flex-shrink-0">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-bold py-2.5 rounded-full transition-all duration-200 active:scale-95"
          >
            Thêm giỏ
          </button>
          <button
            onClick={handleBuyNow}
            className="flex-1 bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold py-2.5 rounded-full transition-all duration-200 active:scale-95 shadow-md shadow-brand-red/20"
          >
            Mua ngay
          </button>
        </div>
      </div>
    </div>
  )
}
