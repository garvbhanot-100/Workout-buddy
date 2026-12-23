const mongoose = require('mongoose')

let connection = null

// reuse the same connection, netlify functions can run many times
const connectDB = async () => {
  if (!connection) {
    connection = mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 8000
    })
  }

  try {
    await connection
  } catch (err) {
    connection = null
    throw err
  }
}

module.exports = connectDB
