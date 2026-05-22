const Product = require('../models/Product')
const Order = require('../models/Order')
const Customer = require('../models/Customer')

// @desc  Thống kê tổng quan
// @route GET /api/dashboard/stats  (admin)
const getStats = async (req, res) => {
  const [
    totalProducts,
    totalOrders,
    totalCustomers,
    pendingOrders,
    revenueAgg,
    topProducts,
    latestOrders,
    ordersByStatus,
  ] = await Promise.all([
    Product.countDocuments({ isActive: true }),
    Order.countDocuments(),
    Customer.countDocuments(),
    Order.countDocuments({ status: 'pending' }),

    // Doanh thu từ đơn hoàn thành
    Order.aggregate([
      { $match: { status: { $in: ['completed', 'shipping'] } } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]),

    // Top 5 sản phẩm bán chạy
    Product.find({ isActive: true })
      .select('name slug images price sold')
      .sort({ sold: -1 })
      .limit(5)
      .lean(),

    // 8 đơn hàng mới nhất
    Order.find()
      .select('orderCode customerName phone totalAmount status createdAt')
      .sort({ createdAt: -1 })
      .limit(8)
      .lean(),

    // Đơn theo trạng thái
    Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 }, revenue: { $sum: '$totalAmount' } } },
    ]),
  ])

  const revenue = revenueAgg[0]?.total || 0

  // Doanh thu 7 ngày gần nhất
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  const revenueWeekAgg = await Order.aggregate([
    {
      $match: {
        status: { $in: ['completed', 'shipping'] },
        createdAt: { $gte: sevenDaysAgo },
      },
    },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        revenue: { $sum: '$totalAmount' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ])

  const statusMap = {}
  ordersByStatus.forEach((s) => { statusMap[s._id] = { count: s.count, revenue: s.revenue } })

  return res.json({
    success: true,
    message: 'Lấy thống kê thành công',
    data: {
      overview: {
        totalProducts,
        totalOrders,
        totalCustomers,
        pendingOrders,
        revenue,
      },
      ordersByStatus: statusMap,
      topProducts,
      latestOrders,
      revenueChart: revenueWeekAgg,
    },
  })
}

module.exports = { getStats }
