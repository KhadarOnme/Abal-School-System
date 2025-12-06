const express = require('express')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()

router.get('/', requireAuth, async (req, res) => {
  res.json({ items: [], message: 'Grades list placeholder' })
})

router.post('/', requireAuth, requireRole(['admin', 'teacher']), async (req, res) => {
  res.status(201).json({ message: 'Grade recorded (placeholder)' })
})

module.exports = router


