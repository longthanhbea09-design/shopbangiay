const mongoose = require('mongoose')

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  name: { type: String, required: true },
  size: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, default: '' },
})

const orderSchema = new mongoose.Schema(
  {
    orderCode: { type: String, unique: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
    customerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    note: { type: String, default: '' },
    items: [orderItemSchema],
    totalAmount: { type: Number, required: true, min: 0 },
    paymentMethod: {
      type: String,
      enum: ['cod', 'bank'],
      default: 'cod',
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'shipping', 'completed', 'cancelled'],
      default: 'pending',
    },
  },
  { timestamps: true }
)

// Tự sinh orderCode trước khi lưu
orderSchema.pre('save', async function (next) {
  if (!this.orderCode) {
    const d = new Date()
    const dateStr =
      `${d.getFullYear()}` +
      `${String(d.getMonth() + 1).padStart(2, '0')}` +
      `${String(d.getDate()).padStart(2, '0')}`
    const rand = Math.floor(Math.random() * 99999).toString().padStart(5, '0')
    this.orderCode = `GGRM-${dateStr}-${rand}`
  }
  next()
})

orderSchema.index({ status: 1, createdAt: -1 })
orderSchema.index({ phone: 1 })

module.exports = mongoose.model('Order', orderSchema)
