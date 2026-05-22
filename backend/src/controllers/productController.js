const Product = require('../models/Product')
const Category = require('../models/Category')
const slugify = require('slugify')

// @desc  Lấy danh sách sản phẩm (có filter, search, paginate)
// @route GET /api/products
const getProducts = async (req, res) => {
  const {
    search, category, gender, minPrice, maxPrice,
    size, tag, sort, page = 1, limit = 12, featured,
  } = req.query

  const filter = { isActive: true }

  // Tìm kiếm theo tên
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { shortDescription: { $regex: search, $options: 'i' } },
    ]
  }

  // Lọc theo danh mục (slug)
  if (category && category !== 'tat-ca') {
    const catDoc = await Category.findOne({ slug: category, isActive: true })
    if (catDoc) filter.category = catDoc._id
    else filter.category = null // không tìm thấy → trả về rỗng
  }

  // Lọc theo giới tính
  if (gender) filter.gender = gender

  // Lọc theo khoảng giá
  if (minPrice || maxPrice) {
    filter.price = {}
    if (minPrice) filter.price.$gte = Number(minPrice)
    if (maxPrice) filter.price.$lte = Number(maxPrice)
  }

  // Lọc theo size
  if (size) filter.sizes = { $in: [Number(size)] }

  // Lọc theo tag
  if (tag) filter.tags = { $in: [tag] }

  // Lọc sản phẩm nổi bật
  if (featured === 'true') filter.isFeatured = true

  // Sắp xếp
  const sortMap = {
    'price-asc': { price: 1 },
    'price-desc': { price: -1 },
    newest: { createdAt: -1 },
    popular: { sold: -1 },
    rating: { sold: -1 },
  }
  const sortObj = sortMap[sort] || { createdAt: -1 }

  const pageNum = Math.max(1, Number(page))
  const limitNum = Math.min(100, Math.max(1, Number(limit)))
  const skip = (pageNum - 1) * limitNum

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name slug')
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum)
      .lean({ virtuals: true }),
    Product.countDocuments(filter),
  ])

  return res.json({
    success: true,
    message: 'Lấy danh sách sản phẩm thành công',
    data: {
      products,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
        hasNext: pageNum < Math.ceil(total / limitNum),
        hasPrev: pageNum > 1,
      },
    },
  })
}

// @desc  Lấy 1 sản phẩm theo slug
// @route GET /api/products/:slug
const getProductBySlug = async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug, isActive: true })
    .populate('category', 'name slug')
    .lean({ virtuals: true })

  if (!product) {
    return res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm' })
  }

  return res.json({ success: true, message: 'Lấy sản phẩm thành công', data: product })
}

// @desc  Tạo sản phẩm mới
// @route POST /api/products  (admin)
const createProduct = async (req, res) => {
  const { name, category } = req.body

  if (!name || !category) {
    return res.status(400).json({ success: false, message: 'Tên và danh mục là bắt buộc' })
  }

  const catExists = await Category.findById(category)
  if (!catExists) {
    return res.status(404).json({ success: false, message: 'Danh mục không tồn tại' })
  }

  const baseSlug = slugify(name, { locale: 'vi', lower: true, strict: true })
  let slug = baseSlug
  let count = 1
  while (await Product.findOne({ slug })) {
    slug = `${baseSlug}-${count++}`
  }

  const product = await Product.create({ ...req.body, slug })
  return res.status(201).json({ success: true, message: 'Tạo sản phẩm thành công', data: product })
}

// @desc  Cập nhật sản phẩm
// @route PUT /api/products/:id  (admin)
const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (!product) {
    return res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm' })
  }

  // Cập nhật slug nếu tên thay đổi
  if (req.body.name && req.body.name !== product.name) {
    const baseSlug = slugify(req.body.name, { locale: 'vi', lower: true, strict: true })
    let slug = baseSlug
    let count = 1
    while (await Product.findOne({ slug, _id: { $ne: product._id } })) {
      slug = `${baseSlug}-${count++}`
    }
    req.body.slug = slug
  }

  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate('category', 'name slug')

  return res.json({ success: true, message: 'Cập nhật sản phẩm thành công', data: updated })
}

// @desc  Xóa sản phẩm (soft delete)
// @route DELETE /api/products/:id  (admin)
const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (!product) {
    return res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm' })
  }

  await Product.findByIdAndUpdate(req.params.id, { isActive: false })
  return res.json({ success: true, message: 'Đã xóa sản phẩm thành công' })
}

// @desc  Bật / tắt trạng thái sản phẩm
// @route PATCH /api/products/:id/toggle-active  (admin)
const toggleActive = async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (!product) {
    return res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm' })
  }

  product.isActive = !product.isActive
  await product.save()

  return res.json({
    success: true,
    message: `Sản phẩm đã được ${product.isActive ? 'bật' : 'tắt'}`,
    data: { isActive: product.isActive },
  })
}

module.exports = { getProducts, getProductBySlug, createProduct, updateProduct, deleteProduct, toggleActive }
