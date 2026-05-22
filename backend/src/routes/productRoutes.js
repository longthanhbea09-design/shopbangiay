const express = require('express')
const router = express.Router()
const {
  getProducts, getProductBySlug, createProduct,
  updateProduct, deleteProduct, toggleActive,
} = require('../controllers/productController')
const { protect, adminOnly } = require('../middleware/authMiddleware')

router.get('/', getProducts)
router.get('/:slug', getProductBySlug)
router.post('/', protect, adminOnly, createProduct)
router.put('/:id', protect, adminOnly, updateProduct)
router.delete('/:id', protect, adminOnly, deleteProduct)
router.patch('/:id/toggle-active', protect, adminOnly, toggleActive)

module.exports = router
