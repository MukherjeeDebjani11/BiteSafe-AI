const express = require("express")
const router = express.Router()
const Incident = require("../models/Incident")

// POST - Save new incident
router.post("/", async (req, res) => {
  try {
    const incident = new Incident(req.body)
    await incident.save()
    res.status(201).json({ 
      message: "Incident reported successfully!",
      data: incident 
    })
  } catch (error) {
    res.status(500).json({ message: "Error saving incident", error })
  }
})

// GET - Get all incidents
router.get("/", async (req, res) => {
  try {
    const incidents = await Incident.find().sort({ reportedAt: -1 })
    res.json(incidents)
  } catch (error) {
    res.status(500).json({ message: "Error fetching incidents", error })
  }
})

module.exports = router
