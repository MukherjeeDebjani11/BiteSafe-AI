const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const app = express()

app.use(cors({
  origin:"*"
}))
app.use(express.json())

// Test route
app.get("/", (req, res) => {
  res.json({ message: "RabiesAlert API running ✅" })
})

// Incidents routes directly here
app.get("/api/incidents", async (req, res) => {
  try {
    const Incident = require("./models/Incident")
    const incidents = await Incident.find()
    res.json(incidents)
  } catch (error) {
    res.status(500).json({ message: "Error", error })
  }
})

app.post("/api/incidents", async (req, res) => {
  try {
    const Incident = require("./models/Incident")
    const incident = new Incident(req.body)
    await incident.save()
    res.status(201).json({ message: "Saved!", data: incident })
  } catch (error) {
    res.status(500).json({ message: "Error", error })
  }
})

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected ✅")
    app.listen(5000, () => {
      console.log("Server running on port 5000 ✅")
    })
  })
  .catch((err) => {
    console.log("Error:", err)
  })