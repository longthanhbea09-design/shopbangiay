require('dotenv').config({ path: require('path').join(__dirname, '../../.env') })
const connectDB = require('../config/db')
const User = require('../models/User')

async function seedAdmin() {
  await connectDB()

  const email = process.env.ADMIN_EMAIL || 'admin@giaygiaremienbac.vn'
  const password = process.env.ADMIN_PASSWORD || 'Admin@123456'
  const name = process.env.ADMIN_NAME || 'Super Admin'

  const existing = await User.findOne({ email })
  if (existing) {
    // Cập nhật password (pre-save hook sẽ hash lại)
    existing.password = password
    existing.role = 'admin'
    await existing.save()
    console.log(`\n✅ Admin đã cập nhật: ${email}`)
  } else {
    await User.create({ name, email, password, role: 'admin' })
    console.log(`\n✅ Admin đã tạo mới: ${email}`)
  }

  console.log('─────────────────────────────────────────')
  console.log(`📧 Email    : ${email}`)
  console.log(`🔑 Password : ${password}`)
  console.log(`🌐 Admin UI : http://localhost:5175`)
  console.log('─────────────────────────────────────────\n')
  process.exit(0)
}

seedAdmin().catch((err) => {
  console.error('❌ Lỗi:', err.message)
  process.exit(1)
})
