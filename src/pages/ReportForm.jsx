import { useState } from "react"
import axios from "axios";

function ReportForm() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    location: "",
    severity: "mild"
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async() => {
    if (!formData.name || !formData.phone || !formData.location) {
      alert("Please fill all required fields!")
      return
    }
    try{
      await axios.post("http://localhost:5000/api/incidents",formData)
      setSubmitted(true)
    }
    catch(error)
    {
      alert("Something went wrong.Please try again!")
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-red-50 flex items-center justify-center px-6">
        <div className="bg-white p-10 rounded-lg shadow text-center max-w-md">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-green-600 mb-2">Report Submitted!</h2>
          <p className="text-gray-600 mb-4">Please go to the nearest hospital immediately and get the anti-rabies vaccine within 24 hours.</p>
          <p className="text-red-600 font-bold">🚨 Emergency: 112</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-red-50 px-6 py-10">
      <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow">
        <h1 className="text-3xl font-bold text-red-600 mb-2">🚨 Report a Dog Bite</h1>
        <p className="text-gray-600 mb-6">Fill this form immediately after a dog bite</p>

        <div className="flex flex-col gap-4">
          <div>
            <label className="font-medium text-gray-700">Full Name *</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:border-red-400"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div>
            <label className="font-medium text-gray-700">Age</label>
            <input
              type="number"
              placeholder="Enter your age"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:border-red-400"
              value={formData.age}
              onChange={(e) => setFormData({...formData, age: e.target.value})}
            />
          </div>

          <div>
            <label className="font-medium text-gray-700">Phone Number *</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:border-red-400"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>

          <div>
            <label className="font-medium text-gray-700">Location *</label>
            <input
              type="text"
              placeholder="Enter your current location"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:border-red-400"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            />
          </div>

          <div>
            <label className="font-medium text-gray-700">Severity</label>
            <select
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:border-red-400"
              value={formData.severity}
              onChange={(e) => setFormData({...formData, severity: e.target.value})}
            >
              <option value="mild">Mild - Small scratch</option>
              <option value="moderate">Moderate - Skin broken</option>
              <option value="severe">Severe - Deep wound</option>
            </select>
          </div>

          <button
            onClick={handleSubmit}
            className="bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 mt-2"
          >
            Submit Report 🚨
          </button>
        </div>
      </div>
    </div>
  )
}

export default ReportForm;