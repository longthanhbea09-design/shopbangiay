import { useCart } from '../context/CartContext'
import { CloseIcon, TrashIcon } from './Icons'
import { SITE_CONFIG } from '../data/products'

function formatPrice(price) {
  return price.toLocaleString('vi-VN') + 'đ'
}

export default function Cart() {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartCount, cartTotal } = useCart()

  const handleZaloBuy = () => {
    if (cartItems.length === 0) return
    const itemLines = cartItems
      .map(item => `• ${item.name} (Size ${item.size}) x${item.quantity} = ${formatPrice(item.price * item.quantity)}`)
      .join('\n')
    const msg = encodeURIComponent(
      `Xin chào, mình muốn đặt hàng:\n${itemLines}\n\nTổng: ${formatPrice(cartTotal)}\n\nMình cần tư vấn thêm ạ!`
    )
    window.open(`${SITE_CONFIG.zalo}?message=${msg}`, '_blank')
  }

  const handleMessengerBuy = () => {
    window.open(SITE_CONFIG.messenger, '_blank')
  }

  return (
    <>
      {/* Backdrop */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Cart panel */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-[60] w-full sm:w-[400px] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-black text-gray-900">Giỏ hàng</h2>
            {cartCount > 0 && (
              <span className="bg-brand-red text-white text-xs font-black px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto cart-scroll">
          {cartItems.length === 0 ? (
            <EmptyCart onClose={() => setIsCartOpen(false)} />
          ) : (
            <div className="p-4 space-y-3">
              {cartItems.map(item => (
                <CartItem
                  key={`${item.id}-${item.size}`}
                  item={item}
                  onRemove={() => removeFromCart(item.id, item.size)}
                  onUpdateQty={(qty) => updateQuantity(item.id, item.size, qty)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-100 p-5 space-y-4 flex-shrink-0 bg-gray-50">
            {/* Promo text */}
            <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-2.5 text-green-800 text-sm font-medium text-center">
              🎉 Đổi size miễn phí trong 7 ngày!
            </div>

            {/* Total */}
            <div className="space-y-1">
              <div className="flex justify-between text-gray-500 text-sm font-medium">
                <span>Tạm tính ({cartCount} sản phẩm)</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-gray-500 text-sm font-medium">
                <span>Phí vận chuyển</span>
                <span className="text-green-600 font-bold">Tính khi đặt hàng</span>
              </div>
              <div className="flex justify-between text-gray-900 text-lg font-black pt-2 border-t border-gray-200 mt-2">
                <span>Tổng cộng</span>
                <span className="text-brand-red">{formatPrice(cartTotal)}</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-2.5">
              <button
                onClick={handleZaloBuy}
                className="w-full bg-brand-red hover:bg-brand-red-dark text-white font-black py-3.5 rounded-full transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-brand-red/20"
              >
                💬 Đặt hàng qua Zalo
              </button>
              <button
                onClick={handleMessengerBuy}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-full transition-all duration-200 active:scale-95 flex items-center justify-center gap-2"
              >
                💬 Đặt hàng qua Messenger
              </button>
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-full border border-gray-200 hover:bg-gray-100 text-gray-600 font-semibold py-3 rounded-full transition-all duration-200 text-sm"
              >
                Tiếp tục mua sắm
              </button>
            </div>

            <p className="text-gray-400 text-[11px] text-center leading-relaxed">
              Nhấn "Đặt hàng qua Zalo" để gửi đơn hàng cho shop tư vấn và xác nhận.
              <br />Thanh toán khi nhận hàng (COD) hoặc chuyển khoản.
            </p>
          </div>
        )}
      </div>
    </>
  )
}

function CartItem({ item, onRemove, onUpdateQty }) {
  return (
    <div className="flex gap-3 bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
      {/* Image */}
      <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className="text-gray-900 text-xs font-bold leading-tight line-clamp-2 mb-1">
          {item.name}
        </h4>
        <div className="text-gray-500 text-xs font-medium mb-2">
          Size: <span className="font-bold text-gray-700">{item.size}</span>
        </div>
        <div className="text-brand-red font-black text-sm">
          {formatPrice(item.price)}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-end justify-between flex-shrink-0">
        {/* Remove */}
        <button
          onClick={onRemove}
          className="text-gray-300 hover:text-brand-red transition-colors p-0.5"
          aria-label="Xóa sản phẩm"
        >
          <TrashIcon size={16} />
        </button>

        {/* Quantity */}
        <div className="flex items-center gap-1.5 bg-gray-100 rounded-xl p-0.5">
          <button
            onClick={() => onUpdateQty(item.quantity - 1)}
            className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg transition-all text-lg font-bold leading-none"
          >
            −
          </button>
          <span className="w-7 text-center text-sm font-black text-gray-900 tabular-nums">
            {item.quantity}
          </span>
          <button
            onClick={() => onUpdateQty(item.quantity + 1)}
            className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg transition-all text-lg font-bold leading-none"
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}

function EmptyCart({ onClose }) {
  return (
    <div className="flex flex-col items-center justify-center h-full py-20 px-6 text-center">
      <div className="text-6xl mb-4">🛒</div>
      <h3 className="text-xl font-black text-gray-900 mb-2">Giỏ hàng trống</h3>
      <p className="text-gray-500 text-sm mb-8 max-w-xs leading-relaxed">
        Chưa có sản phẩm nào trong giỏ hàng. Hãy chọn đôi giày ưng ý!
      </p>
      <button
        onClick={onClose}
        className="bg-brand-red hover:bg-brand-red-dark text-white font-bold px-8 py-3 rounded-full transition-all duration-200 active:scale-95"
      >
        Mua sắm ngay →
      </button>
    </div>
  )
}
