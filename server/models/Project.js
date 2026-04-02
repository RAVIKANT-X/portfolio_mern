// server/models/Project.js

const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, required: true },
  tech:        [String],           // array of strings like ["React", "Node"]
  github:      String,
  live:        String
})

module.exports = mongoose.model('Project', projectSchema)