const express = require('express')
const router = express.Router()
const { login, registerAdmin, getMe } = require('../controllers/authController')
const { protect } = require('../middleware/authMiddleware')

router.post('/login', login)
router.post('/register-admin', registerAdmin)
router.get('/me', protect, getMe)

module.exports = router
