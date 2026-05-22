const mongoose = require('mongoose')

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, default: '' },
    shortDescription: { type: String, default: '' },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    gender: {
      type: String,
      enum: ['nam', 'nu', 'tre-em', 'unisex'],
      default: 'unisex',
    },
    price: { type: Number, required: true, min: 0 },
    oldPrice: { type: Number, default: 0, min: 0 },
    images: [{ type: String }],
    sizes: [{ type: Number }],
    stock: { type: Number, default: 0, min: 0 },
    sold: { type: Number, default: 0, min: 0 },
    tags: [{ type: String, enum: ['ban-chay', 'sale', 'moi'] }],
    brand: { type: String, default: 'Giày Giá Rẻ MB' },
    color: { type: String, default: '' },
    material: { type: String, default: '' },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
)

// Index để tìm kiếm nhanh (slug đã có unique index từ schema definition)
productSchema.index({ name: 'text', shortDescription: 'text' })
productSchema.index({ category: 1, isActive: 1 })
productSchema.index({ price: 1 })
productSchema.index({ sold: -1 })

// Virtual: discount %
productSchema.virtual('discount').get(function () {
  if (!this.oldPrice || this.oldPrice <= this.price) return 0
  return Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100)
})

productSchema.set('toJSON', { virtuals: true })
productSchema.set('toObject', { virtuals: true })

module.exports = mongoose.model('Product', productSchema)
