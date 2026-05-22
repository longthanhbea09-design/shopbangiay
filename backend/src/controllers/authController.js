const User = require('../models/User')
const generateToken = require('../utils/generateToken')

// @desc  Đăng nhập admin
// @route POST /api/auth/login
const login = async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Vui lòng nhập email và mật khẩu' })
  }

  const user = await User.findOne({ email }).select('+password')
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ success: false, message: 'Email hoặc mật khẩu không đúng' })
  }

  return res.json({
    success: true,
    message: 'Đăng nhập thành công',
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    },
  })
}

// @desc  Tạo tài khoản admin (chỉ dùng khi setup / seed)
// @route POST /api/auth/register-admin
const registerAdmin = async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Vui lòng điền đầy đủ thông tin' })
  }
  if (password.length < 6) {
    return res.status(400).json({ success: false, message: 'Mật khẩu phải có ít nhất 6 ký tự' })
  }

  const exists = await User.findOne({ email })
  if (exists) {
    return res.status(409).json({ success: false, message: 'Email đã được sử dụng' })
  }

  const user = await User.create({ name, email, password, role: 'admin' })

  return res.status(201).json({
    success: true,
    message: 'Tạo tài khoản admin thành công',
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    },
  })
}

// @desc  Lấy thông tin admin hiện tại
// @route GET /api/auth/me
const getMe = async (req, res) => {
  const user = req.user
  return res.json({
    success: true,
    message: 'Lấy thông tin thành công',
    data: { _id: user._id, name: user.name, email: user.email, role: user.role },
  })
}

module.exports = { login, registerAdmin, getMe }
