const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

const router = express.Router()

function signToken(user) {
  const payload = { sub: user._id.toString(), role: user.role, email: user.email }
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error('JWT_SECRET is not set')
  return jwt.sign(payload, secret, { expiresIn: '7d' })
}

router.post('/register', async (req, res, next) => {
  try {
    const { email, password, role, name } = req.body
    if (!email || !password || !role || !name) {
      return res.status(400).json({ error: 'email, password, role, name required' })
    }
    const existing = await User.findOne({ email })
    if (existing) return res.status(409).json({ error: 'Email already in use' })
    const passwordHash = await bcrypt.hash(password, 10)
    const user = await User.create({ email, passwordHash, role, name })
    const token = signToken(user)
    res.status(201).json({ token, user: { id: user._id, email: user.email, role: user.role, name: user.name } })
  } catch (err) {
    next(err)
  }
})

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ error: 'email and password required' })
    const user = await User.findOne({ email })
    if (!user) return res.status(401).json({ error: 'Invalid credentials' })
    const ok = await bcrypt.compare(password, user.passwordHash)
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
    const token = signToken(user)
    res.json({ token, user: { id: user._id, email: user.email, role: user.role, name: user.name } })
  } catch (err) {
    next(err)
  }
})

const { requireAuth } = require('../middleware/auth')

router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.sub).select('_id email role name')
    if (!user) return res.status(404).json({ error: 'User not found' })
    res.json({ user: { id: user._id, email: user.email, role: user.role, name: user.name } })
  } catch (err) {
    next(err)
  }
})

module.exports = router


