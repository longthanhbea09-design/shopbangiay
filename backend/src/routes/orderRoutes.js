const express = require('express')
const router = express.Router()
const { createOrder, getOrders, getOrderById, updateOrderStatus, deleteOrder } = require('../controllers/orderController')
const { protect, adminOnly } = require('../middleware/authMiddleware')

router.post('/', createOrder)                                            // public – khách đặt hàng
router.get('/', protect, adminOnly, getOrders)
router.get('/:id', protect, adminOnly, getOrderById)
router.patch('/:id/status', protect, adminOnly, updateOrderStatus)
router.delete('/:id', protect, adminOnly, deleteOrder)

module.exports = router
