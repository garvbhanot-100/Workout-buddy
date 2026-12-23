const express = require('express')
const connectDB = require('./config/db')
const workoutRoutes = require('./routes/workouts')

const app = express()

app.use(express.json())

const useDB = async (req, res, next) => {
  try {
    await connectDB()
    next()
  } catch (err) {
    console.log(err.message)
    res.status(500).json({ error: 'Could not connect to the database' })
  }
}

// second path is for when it runs as a netlify function
app.use(['/api/workouts', '/.netlify/functions/api/workouts'], useDB, workoutRoutes)

module.exports = app
