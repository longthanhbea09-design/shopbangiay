const Customer = require('../models/Customer')
const Order = require('../models/Order')

// @desc  Lấy danh sách khách hàng
// @route GET /api/customers  (admin)
const getCustomers = async (req, res) => {
  const { page = 1, limit = 20, search, sort = '-totalSpent' } = req.query
  const filter = {}

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { phone: { $regex: search, $options: 'i' } },
    ]
  }

  const ALLOWED_SORTS = ['-totalSpent', '-totalOrders', '-createdAt', 'name']
  const sortField = ALLOWED_SORTS.includes(sort) ? sort : '-totalSpent'

  const pageNum = Math.max(1, Number(page))
  const limitNum = Math.min(100, Number(limit))
  const skip = (pageNum - 1) * limitNum

  const [customers, total] = await Promise.all([
    Customer.find(filter).sort(sortField).skip(skip).limit(limitNum).lean(),
    Customer.countDocuments(filter),
  ])

  return res.json({
    success: true,
    message: 'Lấy danh sách khách hàng thành công',
    data: {
      customers,
      pagination: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
    },
  })
}

// @desc  Lấy chi tiết khách hàng + lịch sử đơn hàng
// @route GET /api/customers/:id  (admin)
const getCustomerById = async (req, res) => {
  const customer = await Customer.findById(req.params.id).lean()
  if (!customer) {
    return res.status(404).json({ success: false, message: 'Không tìm thấy khách hàng' })
  }

  const orders = await Order.find({ customer: req.params.id })
    .select('orderCode totalAmount status createdAt items')
    .sort({ createdAt: -1 })
    .limit(10)
    .lean()

  return res.json({
    success: true,
    message: 'Lấy thông tin khách hàng thành công',
    data: { ...customer, recentOrders: orders },
  })
}

module.exports = { getCustomers, getCustomerById }
