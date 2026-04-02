const express = require('express')      // import Express
const mongoose = require('mongoose')    // import Mongoose
const cors = require('cors')            // import CORS
require('dotenv').config()     
// At the top of server.js, after other requires:
const projectRoutes = require('./routes/projects')



const app = express()                   // create the server app

// Middleware — runs on every request
app.use(cors())                         // allow React to talk to this server
app.use(express.json())   
// After app.use(express.json()):
app.use('/api/projects', projectRoutes)

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected ✅'))
  .catch(err => {
    console.log('DB Error:', err.message)
    process.exit(1)
  })
// A simple test route
app.get('/', (req, res) => {
  res.send('Server is running!')
})

// Start listening on port 5000
app.listen(5000, () => {
  console.log('Server running on port')
})