import { reviews } from '../data/products'
import { StarIcon } from './Icons'

export default function Reviews() {
  return (
    <section className="py-14 md:py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <p className="text-brand-red font-bold text-sm uppercase tracking-widest mb-2">Đánh giá</p>
          <h2 className="section-title">Khách hàng nói gì về chúng tôi</h2>

          {/* Overall rating */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="text-4xl font-black text-gray-900">4.8</div>
            <div>
              <div className="flex gap-0.5 mb-1">
                {[1,2,3,4,5].map(i => <StarIcon key={i} filled size={20} />)}
              </div>
              <div className="text-gray-500 text-sm font-medium">Dựa trên 2,400+ đánh giá</div>
            </div>
          </div>
        </div>

        {/* Reviews grid - horizontal scroll on mobile */}
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible md:pb-0">
          {reviews.map(review => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-12 grid grid-cols-3 gap-4 md:gap-6 border-t border-gray-100 pt-10">
          {[
            { num: '10,000+', label: 'Khách hàng đã mua' },
            { num: '98%', label: 'Hài lòng khi nhận hàng' },
            { num: '500+', label: 'Đơn hàng mỗi tháng' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className="text-2xl md:text-3xl font-black text-brand-dark">{s.num}</div>
              <div className="text-gray-500 text-xs md:text-sm mt-1 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ReviewCard({ review }) {
  return (
    <div className="flex-shrink-0 w-72 md:w-auto bg-gray-50 hover:bg-white border border-gray-100 hover:border-gray-200 hover:shadow-lg rounded-2xl p-5 md:p-6 transition-all duration-300 flex flex-col gap-3">
      {/* Stars */}
      <div className="flex gap-0.5">
        {[1,2,3,4,5].map(i => (
          <StarIcon key={i} filled={i <= review.rating} size={14} />
        ))}
      </div>

      {/* Content */}
      <p className="text-gray-700 text-sm leading-relaxed font-medium flex-1">
        "{review.content}"
      </p>

      {/* Product tag */}
      <div className="inline-flex">
        <span className="bg-gray-100 text-gray-600 text-[11px] font-semibold px-2.5 py-1 rounded-full">
          {review.product}
        </span>
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 pt-1 border-t border-gray-100">
        <img
          src={review.avatar}
          alt={`Ảnh đại diện của ${review.name}`}
          className="w-9 h-9 rounded-full object-cover flex-shrink-0 bg-gray-200"
          loading="lazy"
          onError={e => {
            e.target.onerror = null
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(review.name)}&background=E31837&color=fff&size=80`
          }}
        />
        <div>
          <div className="text-gray-900 text-sm font-bold">{review.name}</div>
          <div className="text-gray-400 text-[11px] font-medium">{review.location} · {review.date}</div>
        </div>
        <div className="ml-auto text-green-600 text-xs font-bold flex-shrink-0">✓ Đã mua</div>
      </div>
    </div>
  )
}
