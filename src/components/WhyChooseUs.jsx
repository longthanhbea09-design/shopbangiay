import { benefits } from '../data/products'

export default function WhyChooseUs() {
  return (
    <section className="py-14 md:py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <p className="text-brand-red font-bold text-sm uppercase tracking-widest mb-2">Tại sao chọn chúng tôi</p>
          <h2 className="section-title">Lý do chọn Giày Giá Rẻ Miền Bắc</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto text-base">
            Chúng tôi cam kết mang lại trải nghiệm mua sắm tốt nhất với giá tốt nhất cho khách hàng miền Bắc.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {benefits.map((b, idx) => (
            <BenefitCard key={idx} benefit={b} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 md:mt-16 bg-gradient-to-r from-brand-dark to-gray-800 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-white">
          <div>
            <h3 className="text-xl md:text-2xl font-black mb-2">Chưa chắc chọn size nào?</h3>
            <p className="text-gray-400 text-sm md:text-base">
              Nhắn tin cho chúng tôi – tư vấn miễn phí trong 5 phút, không cần mua ngay.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a
              href="https://zalo.me/0912345678"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-bold px-6 py-3 rounded-full transition-all duration-200 active:scale-95 text-sm whitespace-nowrap"
            >
              💬 Nhắn Zalo
            </a>
            <a
              href="https://m.me/giaygiaremienbac"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-full transition-all duration-200 active:scale-95 text-sm whitespace-nowrap"
            >
              💬 Nhắn Messenger
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function BenefitCard({ benefit }) {
  return (
    <div className="group bg-gray-50 hover:bg-brand-red/5 border border-gray-100 hover:border-brand-red/20 rounded-2xl p-5 md:p-6 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      {/* Icon */}
      <div className="w-14 h-14 md:w-16 md:h-16 bg-white group-hover:bg-brand-red/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl md:text-4xl shadow-sm transition-colors duration-300">
        {benefit.icon}
      </div>
      {/* Title */}
      <h3 className="font-black text-gray-900 text-sm md:text-base mb-2 leading-tight">
        {benefit.title}
      </h3>
      {/* Description */}
      <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
        {benefit.desc}
      </p>
    </div>
  )
}
