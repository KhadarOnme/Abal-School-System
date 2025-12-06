const express = require('express')
const { requireAuth } = require('../middleware/auth')

const router = express.Router()

// Placeholder endpoint: return an empty list scoped to the authenticated parent
router.get('/', requireAuth, async (req, res) => {
  const scope = (req.query.scope || '').toString()
  if (scope === 'parent') {
    return res.json({ items: [] })
  }
  return res.json({ items: [] })
})

module.exports = router



