const express = require('express')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()

router.get('/', requireAuth, async (req, res) => {
  res.json({ items: [], message: 'Classes list placeholder' })
})

router.post('/', requireAuth, requireRole(['admin']), async (req, res) => {
  res.status(201).json({ message: 'Class created (placeholder)' })
})

module.exports = router


