const mongoose = require('mongoose')
const Workout = require('../models/Workout')

// GET all workouts, newest first
const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find().sort({ createdAt: -1 })
    res.status(200).json(workouts)
  } catch (err) {
    res.status(500).json({ error: 'Could not get workouts' })
  }
}

// POST a new workout
const createWorkout = async (req, res) => {
  const { title, load, reps } = req.body || {}

  try {
    const workout = await Workout.create({ title, load, reps })
    res.status(201).json(workout)
  } catch (err) {
    if (err.name === 'ValidationError') {
      const fields = Object.keys(err.errors)
      const messages = fields.map((field) => {
        // cast errors happen when someone sends text in a number field
        if (err.errors[field].name === 'CastError') {
          return `${field} must be a number`
        }
        return err.errors[field].message
      })

      return res.status(400).json({ error: messages.join(', '), fields })
    }

    res.status(500).json({ error: 'Could not add workout' })
  }
}

// DELETE a workout
const deleteWorkout = async (req, res) => {
  const { id } = req.params

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: 'Invalid workout id' })
  }

  try {
    const workout = await Workout.findByIdAndDelete(id)

    if (!workout) {
      return res.status(404).json({ error: 'Workout not found' })
    }

    res.status(200).json(workout)
  } catch (err) {
    res.status(500).json({ error: 'Could not delete workout' })
  }
}

module.exports = { getWorkouts, createWorkout, deleteWorkout }
