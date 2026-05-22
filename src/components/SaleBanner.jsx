import { useState, useEffect } from 'react'
import { SITE_CONFIG } from '../data/products'

function getNextSunday() {
  const now = new Date()
  const dayOfWeek = now.getDay()
  const daysUntilSunday = dayOfWeek === 0 ? 7 : 7 - dayOfWeek
  const nextSunday = new Date(now)
  nextSunday.setDate(now.getDate() + daysUntilSunday)
  nextSunday.setHours(23, 59, 59, 999)
  return nextSunday
}

function useCountdown(targetDate) {
  const calc = () => {
    const diff = targetDate - Date.now()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    }
  }
  const [time, setTime] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000)
    return () => clearInterval(id)
  }, [targetDate])
  return time
}

function Pad({ n }) {
  return String(n).padStart(2, '0')
}

export default function SaleBanner({ onShopSale }) {
  const target = getNextSunday()
  const { days, hours, minutes, seconds } = useCountdown(target)

  return (
    <section
      className="relative py-14 md:py-20 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0A0A0A 0%, #1a0505 50%, #0A0A0A 100%)',
      }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'repeating-linear-gradient(-45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
          backgroundSize: '24px 24px',
        }}
      />
      {/* Red glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #E31837, transparent)' }}
      />

      <div className="relative z-10 container mx-auto px-4 md:px-8 text-center text-white">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-brand-red/20 border border-brand-red/50 text-brand-red text-xs font-bold px-4 py-2 rounded-full mb-5 tracking-wider">
          🔥 FLASH SALE CUỐI TUẦN
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-3 leading-none tracking-tight text-shadow">
          SALE CUỐI TUẦN
        </h2>
        <p className="text-brand-red text-2xl sm:text-3xl md:text-4xl font-black mb-6">
          GIẢM ĐẾN <span className="text-4xl sm:text-5xl">50%</span>
        </p>
        <p className="text-gray-400 text-base md:text-lg font-medium mb-10">
          Số lượng có hạn – Nhanh tay kẻo hết! Chương trình kết thúc sau:
        </p>

        {/* Countdown */}
        <div className="flex items-center justify-center gap-3 md:gap-5 mb-10">
          {[
            { val: days, label: 'Ngày' },
            { val: hours, label: 'Giờ' },
            { val: minutes, label: 'Phút' },
            { val: seconds, label: 'Giây' },
          ].map((item, idx) => (
            <div key={item.label} className="flex items-center gap-3 md:gap-5">
              <div className="text-center">
                <div className="bg-white/10 backdrop-blur border border-white/10 rounded-2xl w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 flex items-center justify-center">
                  <span className="text-2xl md:text-3xl lg:text-4xl font-black tabular-nums">
                    <Pad n={item.val} />
                  </span>
                </div>
                <div className="text-gray-400 text-[11px] md:text-xs font-semibold mt-2 uppercase tracking-wide">
                  {item.label}
                </div>
              </div>
              {idx < 3 && (
                <span className="text-brand-red text-3xl font-black -mt-5 select-none">:</span>
              )}
            </div>
          ))}
        </div>

        {/* CTA button */}
        <button
          onClick={onShopSale}
          className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-black text-lg px-10 py-4 rounded-full transition-all duration-200 active:scale-95 shadow-xl shadow-brand-red/30 hover:shadow-brand-red/50"
        >
          🛒 Săn sale ngay
        </button>

        {/* Features row */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-10 text-gray-400 text-sm font-medium">
          <span>✅ Đổi size miễn phí</span>
          <span>✅ Giao hàng toàn miền Bắc</span>
          <span>✅ Thanh toán khi nhận hàng</span>
        </div>
      </div>
    </section>
  )
}
