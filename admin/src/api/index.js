const BASE = 'http://localhost:5001/api'

function getToken() {
  return localStorage.getItem('ggrm_admin_token')
}

async function req(path, options = {}) {
  const token = getToken()
  let res
  try {
    res = await fetch(`${BASE}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...options,
    })
  } catch {
    throw new Error('Không kết nối được máy chủ. Hãy chắc chắn backend đang chạy tại cổng 5001.')
  }
  const json = await res.json().catch(() => ({ success: false, message: 'Server trả về dữ liệu không hợp lệ' }))
  if (!json.success) throw new Error(json.message || 'Lỗi không xác định')
  return json
}

// Auth
export const login = (email, password) =>
  req('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })

export const getMe = () => req('/auth/me')

// Dashboard
export const getDashboardStats = () => req('/dashboard/stats')

// Products
export const getProducts = (params = {}) =>
  req(`/products?${new URLSearchParams({ limit: 50, ...params })}`)

export const getProductBySlug = (slug) => req(`/products/${slug}`)

export const createProduct = (data) =>
  req('/products', { method: 'POST', body: JSON.stringify(data) })

export const updateProduct = (id, data) =>
  req(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) })

export const deleteProduct = (id) =>
  req(`/products/${id}`, { method: 'DELETE' })

export const toggleProduct = (id) =>
  req(`/products/${id}/toggle-active`, { method: 'PATCH' })

// Categories
export const getCategories = () => req('/categories')

export const createCategory = (data) =>
  req('/categories', { method: 'POST', body: JSON.stringify(data) })

export const updateCategory = (id, data) =>
  req(`/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) })

export const deleteCategory = (id) =>
  req(`/categories/${id}`, { method: 'DELETE' })

// Orders
export const getOrders = (params = {}) =>
  req(`/orders?${new URLSearchParams({ limit: 30, ...params })}`)

export const getOrderById = (id) => req(`/orders/${id}`)

export const updateOrderStatus = (id, status) =>
  req(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) })

export const deleteOrder = (id) =>
  req(`/orders/${id}`, { method: 'DELETE' })

// Customers
export const getCustomers = (params = {}) =>
  req(`/customers?${new URLSearchParams({ limit: 30, ...params })}`)
