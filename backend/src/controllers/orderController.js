const Order = require('../models/Order')
const Customer = require('../models/Customer')
const Product = require('../models/Product')

// @desc  Tạo đơn hàng (dùng từ frontend)
// @route POST /api/orders  (public)
const createOrder = async (req, res) => {
  const { customerName, phone, address, note, items, paymentMethod = 'cod' } = req.body

  // Validate bắt buộc
  if (!customerName || !phone || !address || !items || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Vui lòng điền đủ: tên, số điện thoại, địa chỉ và sản phẩm',
    })
  }

  if (!/^(0[3|5|7|8|9])+([0-9]{8})$/.test(phone)) {
    return res.status(400).json({ success: false, message: 'Số điện thoại không đúng định dạng Việt Nam' })
  }

  // Kiểm tra và tính tổng tiền từ DB (tránh giả mạo giá)
  const validatedItems = []
  let totalAmount = 0

  for (const item of items) {
    if (!item.productId || !item.size || !item.quantity || item.quantity < 1) {
      return res.status(400).json({ success: false, message: 'Thông tin sản phẩm không hợp lệ' })
    }

    const product = await Product.findById(item.productId)
    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: `Sản phẩm không tồn tại hoặc đã ngừng bán`,
      })
    }
    if (!product.sizes.includes(Number(item.size))) {
      return res.status(400).json({
        success: false,
        message: `Size ${item.size} không có sẵn cho sản phẩm "${product.name}"`,
      })
    }

    const lineTotal = product.price * item.quantity
    totalAmount += lineTotal

    validatedItems.push({
      product: product._id,
      name: product.name,
      size: item.size,
      quantity: item.quantity,
      price: product.price,
      image: product.images?.[0] || '',
    })
  }

  // Tạo hoặc cập nhật customer
  let customer = await Customer.findOne({ phone })
  if (customer) {
    customer.totalOrders += 1
    customer.totalSpent += totalAmount
    if (!customer.address && address) customer.address = address
    await customer.save()
  } else {
    customer = await Customer.create({ name: customerName, phone, address })
  }

  // Tạo đơn hàng
  const order = await Order.create({
    customer: customer._id,
    customerName,
    phone,
    address,
    note: note || '',
    items: validatedItems,
    totalAmount,
    paymentMethod,
  })

  // Tăng sold count cho sản phẩm
  await Promise.all(
    validatedItems.map((item) =>
      Product.findByIdAndUpdate(item.product, { $inc: { sold: item.quantity } })
    )
  )

  return res.status(201).json({
    success: true,
    message: 'Đặt hàng thành công! Shop sẽ liên hệ xác nhận trong vòng 30 phút.',
    data: {
      orderCode: order.orderCode,
      totalAmount: order.totalAmount,
      paymentMethod: order.paymentMethod,
      status: order.status,
    },
  })
}

// @desc  Lấy danh sách đơn hàng
// @route GET /api/orders  (admin)
const getOrders = async (req, res) => {
  const { status, page = 1, limit = 20, phone, search } = req.query

  const filter = {}
  if (status) filter.status = status
  if (phone) filter.phone = { $regex: phone, $options: 'i' }
  if (search) {
    filter.$or = [
      { orderCode: { $regex: search, $options: 'i' } },
      { customerName: { $regex: search, $options: 'i' } },
      { phone: { $regex: search, $options: 'i' } },
    ]
  }

  const pageNum = Math.max(1, Number(page))
  const limitNum = Math.min(100, Math.max(1, Number(limit)))
  const skip = (pageNum - 1) * limitNum

  const [orders, total] = await Promise.all([
    Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum).lean(),
    Order.countDocuments(filter),
  ])

  return res.json({
    success: true,
    message: 'Lấy danh sách đơn hàng thành công',
    data: {
      orders,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    },
  })
}

// @desc  Lấy chi tiết 1 đơn hàng
// @route GET /api/orders/:id  (admin)
const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id).populate('customer', 'name phone totalOrders totalSpent')
  if (!order) {
    return res.status(404).json({ success: false, message: 'Không tìm thấy đơn hàng' })
  }
  return res.json({ success: true, message: 'Lấy đơn hàng thành công', data: order })
}

// @desc  Cập nhật trạng thái đơn hàng
// @route PATCH /api/orders/:id/status  (admin)
const updateOrderStatus = async (req, res) => {
  const { status } = req.body
  const allowed = ['pending', 'confirmed', 'shipping', 'completed', 'cancelled']
  if (!status || !allowed.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Trạng thái không hợp lệ. Chọn một trong: ${allowed.join(', ')}`,
    })
  }

  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true })
  if (!order) {
    return res.status(404).json({ success: false, message: 'Không tìm thấy đơn hàng' })
  }

  return res.json({ success: true, message: 'Cập nhật trạng thái thành công', data: { status: order.status } })
}

// @desc  Xóa đơn hàng
// @route DELETE /api/orders/:id  (admin)
const deleteOrder = async (req, res) => {
  const order = await Order.findById(req.params.id)
  if (!order) {
    return res.status(404).json({ success: false, message: 'Không tìm thấy đơn hàng' })
  }
  if (order.status === 'shipping') {
    return res.status(400).json({
      success: false,
      message: 'Không thể xóa đơn hàng đang giao',
    })
  }
  await Order.findByIdAndDelete(req.params.id)
  return res.json({ success: true, message: 'Xóa đơn hàng thành công' })
}

module.exports = { createOrder, getOrders, getOrderById, updateOrderStatus, deleteOrder }
