import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import HeroBanner from './components/HeroBanner'
import Categories from './components/Categories'
import ProductGrid from './components/ProductGrid'
import SaleBanner from './components/SaleBanner'
import WhyChooseUs from './components/WhyChooseUs'
import Lookbook from './components/Lookbook'
import Reviews from './components/Reviews'
import Footer from './components/Footer'
import Cart from './components/Cart'

export default function App() {
  const [activeCategory, setActiveCategory] = useState('tat-ca')
  const [searchQuery, setSearchQuery] = useState('')

  const handleCategorySelect = (catId) => {
    setActiveCategory(catId)
    setSearchQuery('')
  }

  const handleViewProducts = () => {
    setActiveCategory('tat-ca')
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleShopSale = () => {
    setActiveCategory('sale')
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleContactClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <CartProvider>
      {/* Sticky header */}
      <Header
        onCategorySelect={handleCategorySelect}
        onContactClick={handleContactClick}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Cart slide-in */}
      <Cart />

      {/* Page content - padding-top to account for fixed header */}
      <main>
        {/* PHẦN 1+2: Hero Banner */}
        <HeroBanner onViewProducts={handleViewProducts} />

        {/* PHẦN 3: Danh mục nổi bật */}
        <Categories onCategorySelect={handleCategorySelect} />

        {/* PHẦN 4: Sản phẩm bán chạy */}
        <ProductGrid
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onCategoryChange={handleCategorySelect}
        />

        {/* PHẦN 5: Banner sale với đồng hồ đếm ngược */}
        <SaleBanner onShopSale={handleShopSale} />

        {/* PHẦN 6: Lý do chọn chúng tôi */}
        <WhyChooseUs />

        {/* PHẦN 7: Lookbook */}
        <Lookbook onCategorySelect={handleCategorySelect} />

        {/* PHẦN 8: Đánh giá khách hàng */}
        <Reviews />
      </main>

      {/* PHẦN 9: Footer */}
      <Footer onContactClick={handleContactClick} />
    </CartProvider>
  )
}
