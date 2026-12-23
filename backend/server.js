require('dotenv').config()
const path = require('path')
const express = require('express')
const app = require('./app')

const PORT = process.env.PORT || 4000

// serve the built react app (used on render)
app.use(express.static(path.join(__dirname, '../frontend/dist')))

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
