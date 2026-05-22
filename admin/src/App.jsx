import { useState } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import Layout from './components/Layout'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ProductsPage from './pages/ProductsPage'
import OrdersPage from './pages/OrdersPage'
import CustomersPage from './pages/CustomersPage'
import CategoriesPage from './pages/CategoriesPage'

function AppInner() {
  const { user, loading } = useAuth()
  const [page, setPage] = useState('dashboard')

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-sm font-medium animate-pulse">Đang tải...</div>
      </div>
    )
  }

  if (!user) return <LoginPage />

  const renderPage = () => {
    switch (page) {
      case 'dashboard':  return <DashboardPage setPage={setPage} />
      case 'products':   return <ProductsPage />
      case 'orders':     return <OrdersPage />
      case 'customers':  return <CustomersPage />
      case 'categories': return <CategoriesPage />
      default:           return <DashboardPage setPage={setPage} />
    }
  }

  return (
    <Layout page={page} setPage={setPage}>
      {renderPage()}
    </Layout>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  )
}
