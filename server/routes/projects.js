// server/routes/projects.js

const express = require('express')
const router = express.Router()
const Project = require('../models/project')

// GET all projects
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find()   // fetch everything from DB
    res.json(projects)                       // send as JSON
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// POST — add a new project
router.post('/', async (req, res) => {
  const project = new Project({
    title:       req.body.title,
    description: req.body.description,
    tech:        req.body.tech,
    github:      req.body.github,
    live:        req.body.live
  })
  try {
    const saved = await project.save()   // save to DB
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

module.exports = router