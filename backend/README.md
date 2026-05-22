# Giày Giá Rẻ Miền Bắc – Backend API

Node.js + Express + MongoDB REST API cho website bán giày.

---

## Cài đặt và chạy

### Bước 1 – Cài packages

```bash
cd backend
npm install
```

### Bước 2 – Tạo file `.env`

```bash
cp .env.example .env
```

Mở `.env` và chỉnh:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/giaygiaremienbac
JWT_SECRET=chuoi_bi_mat_cua_ban_it_nhat_32_ky_tu
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@giaygiaremienbac.vn
ADMIN_PASSWORD=Admin@123456
ADMIN_NAME=Super Admin
```

> Nếu dùng MongoDB Atlas, thay `MONGO_URI` bằng connection string từ Atlas.

### Bước 3 – Chạy MongoDB (local)

```bash
# macOS (Homebrew)
brew services start mongodb-community

# hoặc chạy trực tiếp
mongod --dbpath /usr/local/var/mongodb
```

### Bước 4 – Seed dữ liệu mẫu

```bash
npm run seed
```

Lệnh này sẽ tạo:
- **1 tài khoản admin** (email + password từ `.env`)
- **7 danh mục** sản phẩm
- **20 sản phẩm** demo

### Bước 5 – Chạy server

```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

Server chạy tại: `http://localhost:5000`

---

## API Endpoints

### Auth

| Method | URL | Mô tả | Auth |
|--------|-----|-------|------|
| POST | `/api/auth/login` | Đăng nhập admin | ❌ |
| POST | `/api/auth/register-admin` | Tạo admin mới | ❌ |
| GET | `/api/auth/me` | Thông tin admin hiện tại | ✅ |

**Login example:**
```json
POST /api/auth/login
{
  "email": "admin@giaygiaremienbac.vn",
  "password": "Admin@123456"
}
```

### Products

| Method | URL | Mô tả | Auth |
|--------|-----|-------|------|
| GET | `/api/products` | Danh sách sản phẩm | ❌ |
| GET | `/api/products/:slug` | Chi tiết sản phẩm | ❌ |
| POST | `/api/products` | Tạo sản phẩm | ✅ Admin |
| PUT | `/api/products/:id` | Cập nhật | ✅ Admin |
| DELETE | `/api/products/:id` | Xóa | ✅ Admin |
| PATCH | `/api/products/:id/toggle-active` | Bật/tắt | ✅ Admin |

**Query parameters cho GET /api/products:**
```
?search=sneaker          # tìm kiếm theo tên
&category=bong-da        # lọc theo slug danh mục
&gender=nam              # nam / nu / tre-em / unisex
&minPrice=100000         # giá từ
&maxPrice=300000         # giá đến
&size=41                 # lọc theo size
&tag=ban-chay            # ban-chay / sale / moi
&sort=price-asc          # price-asc / price-desc / newest / popular
&page=1                  # trang
&limit=12                # số sản phẩm mỗi trang
```

### Categories

| Method | URL | Mô tả | Auth |
|--------|-----|-------|------|
| GET | `/api/categories` | Tất cả danh mục | ❌ |
| POST | `/api/categories` | Tạo danh mục | ✅ Admin |
| PUT | `/api/categories/:id` | Cập nhật | ✅ Admin |
| DELETE | `/api/categories/:id` | Xóa | ✅ Admin |

### Orders

| Method | URL | Mô tả | Auth |
|--------|-----|-------|------|
| POST | `/api/orders` | Khách đặt hàng | ❌ |
| GET | `/api/orders` | Danh sách đơn | ✅ Admin |
| GET | `/api/orders/:id` | Chi tiết đơn | ✅ Admin |
| PATCH | `/api/orders/:id/status` | Cập nhật trạng thái | ✅ Admin |
| DELETE | `/api/orders/:id` | Xóa đơn | ✅ Admin |

**Tạo đơn hàng từ frontend:**
```json
POST /api/orders
{
  "customerName": "Nguyễn Văn A",
  "phone": "0912345678",
  "address": "123 Phố Huế, Hà Nội",
  "note": "Giao giờ hành chính",
  "paymentMethod": "cod",
  "items": [
    {
      "productId": "...",
      "size": 41,
      "quantity": 1
    }
  ]
}
```

### Customers

| Method | URL | Mô tả | Auth |
|--------|-----|-------|------|
| GET | `/api/customers` | Danh sách khách | ✅ Admin |
| GET | `/api/customers/:id` | Chi tiết + lịch sử | ✅ Admin |

### Dashboard

| Method | URL | Mô tả | Auth |
|--------|-----|-------|------|
| GET | `/api/dashboard/stats` | Thống kê tổng quan | ✅ Admin |

---

## Response format

**Thành công:**
```json
{
  "success": true,
  "message": "Thành công",
  "data": {}
}
```

**Lỗi:**
```json
{
  "success": false,
  "message": "Nội dung lỗi cụ thể"
}
```

---

## Test bằng Postman / curl

```bash
# Health check
curl http://localhost:5000

# Đăng nhập
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@giaygiaremienbac.vn","password":"Admin@123456"}'

# Lấy sản phẩm
curl "http://localhost:5000/api/products?limit=5&sort=popular"

# Lấy danh mục
curl http://localhost:5000/api/categories

# Dashboard (cần token)
curl http://localhost:5000/api/dashboard/stats \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Kết nối frontend React

Trong frontend, thay data tĩnh bằng API calls:

```js
// src/hooks/useProducts.js
const API = 'http://localhost:5000/api'

export async function fetchProducts(params = {}) {
  const query = new URLSearchParams(params).toString()
  const res = await fetch(`${API}/products?${query}`)
  const json = await res.json()
  return json.data
}

export async function fetchCategories() {
  const res = await fetch(`${API}/categories`)
  const json = await res.json()
  return json.data
}

export async function createOrder(orderData) {
  const res = await fetch(`${API}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData),
  })
  return res.json()
}
```
