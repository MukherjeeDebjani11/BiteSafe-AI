function Hospitals() {
  const hospitals = [
    {
      name: "AIIMS New Delhi",
      address: "Ansari Nagar, New Delhi - 110029",
      phone: "011-26588500",
      vaccine: true
    },
    {
      name: "Safdarjung Hospital",
      address: "Ansari Nagar West, New Delhi - 110029",
      phone: "011-26707444",
      vaccine: true
    },
    {
      name: "Ram Manohar Lohia Hospital",
      address: "Baba Kharak Singh Marg, New Delhi - 110001",
      phone: "011-23365525",
      vaccine: true
    },
    {
      name: "Lok Nayak Hospital",
      address: "Jawahar Lal Nehru Marg, New Delhi - 110002",
      phone: "011-23232400",
      vaccine: true
    }
  ]

  return (
    <div className="min-h-screen bg-red-50 px-6 py-10">
      <h1 className="text-3xl font-bold text-red-600 text-center mb-2">
        🏥 Nearby Hospitals
      </h1>
      <p className="text-center text-gray-600 mb-8">
        These hospitals provide free anti-rabies vaccine (PEP)
      </p>
      <div className="max-w-3xl mx-auto grid gap-6">
        {hospitals.map((hospital, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold text-gray-800">{hospital.name}</h2>
            <p className="text-gray-600 mt-1">📍 {hospital.address}</p>
            <p className="text-gray-600">📞 {hospital.phone}</p>
            <span className="inline-block mt-3 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
              ✅ Anti-Rabies Vaccine Available
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Hospitals;