const express = require('express')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()

router.get('/', requireAuth, async (req, res) => {
  res.json({ items: [], message: 'Fees list placeholder' })
})

router.post('/', requireAuth, requireRole(['admin']), async (req, res) => {
  res.status(201).json({ message: 'Fee created (placeholder)' })
})

router.post('/:id/payment', requireAuth, requireRole(['admin']), async (req, res) => {
  res.status(201).json({ message: 'Payment recorded (placeholder)' })
})

module.exports = router


