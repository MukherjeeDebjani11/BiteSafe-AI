const mongoose = require("mongoose")

const incidentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number
  },
  phone: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  lat: {
    type: Number,
    default: null
  },
  lng: {
    type: Number,
    default: null
  },
  severity: {
    type: String,
    enum: ["mild", "moderate", "severe"],
    default: "mild"
  },
  reportedAt: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model("Incident", incidentSchema)