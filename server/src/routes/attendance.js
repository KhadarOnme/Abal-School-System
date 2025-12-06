const express = require('express')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()

router.get('/', requireAuth, requireRole(['admin', 'teacher']), async (req, res) => {
  res.json({ items: [], message: 'Attendance list placeholder' })
})

router.post('/', requireAuth, requireRole(['admin', 'teacher']), async (req, res) => {
  res.status(201).json({ message: 'Attendance recorded (placeholder)' })
})

module.exports = router


