const Category = require('../models/Category')
const Product = require('../models/Product')

// @desc  Lấy tất cả danh mục
// @route GET /api/categories
const getCategories = async (req, res) => {
  const categories = await Category.find({ isActive: true }).sort({ name: 1 }).lean()

  // Đếm số sản phẩm trong từng danh mục
  const withCount = await Promise.all(
    categories.map(async (cat) => ({
      ...cat,
      productCount: await Product.countDocuments({ category: cat._id, isActive: true }),
    }))
  )

  return res.json({ success: true, message: 'Lấy danh mục thành công', data: withCount })
}

// @desc  Tạo danh mục mới
// @route POST /api/categories  (admin)
const createCategory = async (req, res) => {
  const { name, slug } = req.body
  if (!name || !slug) {
    return res.status(400).json({ success: false, message: 'Tên và slug là bắt buộc' })
  }

  const category = await Category.create(req.body)
  return res.status(201).json({ success: true, message: 'Tạo danh mục thành công', data: category })
}

// @desc  Cập nhật danh mục
// @route PUT /api/categories/:id  (admin)
const updateCategory = async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })
  if (!category) {
    return res.status(404).json({ success: false, message: 'Không tìm thấy danh mục' })
  }
  return res.json({ success: true, message: 'Cập nhật danh mục thành công', data: category })
}

// @desc  Xóa danh mục
// @route DELETE /api/categories/:id  (admin)
const deleteCategory = async (req, res) => {
  const category = await Category.findById(req.params.id)
  if (!category) {
    return res.status(404).json({ success: false, message: 'Không tìm thấy danh mục' })
  }

  const productCount = await Product.countDocuments({ category: req.params.id, isActive: true })
  if (productCount > 0) {
    return res.status(400).json({
      success: false,
      message: `Không thể xóa: còn ${productCount} sản phẩm trong danh mục này`,
    })
  }

  await Category.findByIdAndDelete(req.params.id)
  return res.json({ success: true, message: 'Xóa danh mục thành công' })
}

module.exports = { getCategories, createCategory, updateCategory, deleteCategory }
