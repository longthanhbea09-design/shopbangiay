require('dotenv').config()
const express = require('express')
const helmet = require('helmet')
const cors = require('cors')
const rateLimit = require('express-rate-limit')
const connectDB = require('./config/db')
const { notFound, errorHandler } = require('./middleware/errorMiddleware')

// Kết nối MongoDB
connectDB()

const app = express()

// ── Bảo mật ──────────────────────────────────────────────────────────────────
app.use(helmet())

app.use(
  cors({
    origin: [
      process.env.CLIENT_URL || 'http://localhost:5173',
      'http://localhost:5174',
      'http://localhost:5175',
      'http://localhost:3000',
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
)

// Rate limiting – 100 req / 15 phút mỗi IP
app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message: { success: false, message: 'Quá nhiều yêu cầu, vui lòng thử lại sau 15 phút' },
    standardHeaders: true,
    legacyHeaders: false,
  })
)

// Rate limiting chặt hơn cho auth routes – 10 lần / 15 phút
app.use(
  '/api/auth/login',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { success: false, message: 'Đăng nhập thất bại quá nhiều lần, thử lại sau 15 phút' },
  })
)

// ── Body parser ───────────────────────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// ── Health check ──────────────────────────────────────────────────────────────
const healthResponse = (req, res) =>
  res.json({ success: true, message: 'Backend đang hoạt động', version: '1.0.0', timestamp: new Date().toISOString() })

app.get('/', healthResponse)
app.get('/api/health', healthResponse)

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/products', require('./routes/productRoutes'))
app.use('/api/categories', require('./routes/categoryRoutes'))
app.use('/api/orders', require('./routes/orderRoutes'))
app.use('/api/customers', require('./routes/customerRoutes'))
app.use('/api/dashboard', require('./routes/dashboardRoutes'))

// ── Error handlers ────────────────────────────────────────────────────────────
app.use(notFound)
app.use(errorHandler)

// ── Start server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`\n🚀 Server chạy tại http://localhost:${PORT}`)
  console.log(`📦 Môi trường: ${process.env.NODE_ENV || 'development'}`)
  console.log(`🗄️  MongoDB: ${process.env.MONGO_URI}`)
})

module.exports = app
