const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const dotenv = require('dotenv')
const { connectToDatabase } = require('./utils/db')

dotenv.config()

const app = express()

app.use(helmet())
app.use(cors({ origin: true, credentials: true }))
app.use(express.json())
app.use(morgan('dev'))

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/attendance', require('./routes/attendance'))
app.use('/api/classes', require('./routes/classes'))
app.use('/api/fees', require('./routes/fees'))
app.use('/api/grades', require('./routes/grades'))
app.use('/api/announcements', require('./routes/announcements'))
app.use('/api/children', require('./routes/children'))

// Global error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err.status || 500
  res.status(status).json({ error: err.message || 'Internal Server Error' })
})

const port = process.env.PORT || 4000

connectToDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`)
    })
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err)
    process.exit(1)
  })


