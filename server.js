const express = require('express')
const path = require('path')
const logger = require('./middleware/logger')
const gameRoutes = require('./routes/gameRoutes')

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(logger)

// Раздача статики
app.use(express.static(path.join(__dirname, 'public')))

// Маршруты игры
app.use('/api', gameRoutes)

const PORT = 8000

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
)
