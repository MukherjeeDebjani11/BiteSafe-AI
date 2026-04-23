import { Link } from "react-router-dom"

function Home() {
  return (
    <div className="min-h-screen bg-red-50">

      {/* Hero Section */}
      <div className="bg-red-600 text-white text-center py-16 px-6">
        <h1 className="text-4xl font-bold mb-4">🐕 RabiesAlert</h1>
        <p className="text-xl mb-8">Report dog bites. Find hospitals. Save lives.</p>
        <div className="flex justify-center gap-4">
          <Link to="/report" className="bg-white text-red-600 font-bold px-6 py-3 rounded-lg hover:bg-red-100">
            Report a Bite
          </Link>
          <Link to="/hospitals" className="border-2 border-white text-white font-bold px-6 py-3 rounded-lg hover:bg-red-700">
            Find Hospital
          </Link>
        </div>
      </div>

      {/* Awareness Section */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-center text-red-600 mb-8">
          ⚠️ What You Must Know About Rabies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <div className="text-4xl mb-3">⏰</div>
            <h3 className="font-bold text-lg mb-2 ">Act Within 24 Hours</h3>
            <p className="text-gray-600">Get the anti-rabies vaccine immediately after a dog bite. Delay can be fatal.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <div className="text-4xl mb-3">🚿</div>
            <h3 className="font-bold text-lg mb-2">Wash the Wound</h3>
            <p className="text-gray-600">Wash the bite with soap and water for 15 minutes immediately after the bite.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <div className="text-4xl mb-3">💉</div>
            <h3 className="font-bold text-lg mb-2">Get PEP Vaccine</h3>
            <p className="text-gray-600">Post Exposure Prophylaxis (PEP) vaccine is available free at government hospitals.</p>
          </div>
        </div>
      </div>

      {/* Facts Section */}
      <div className="bg-red-600 text-white text-center py-10 px-6">
        <h2 className="text-2xl font-bold mb-6">📊 Rabies in India</h2>
        <div className="flex justify-center gap-12 flex-wrap">
          <div>
            <p className="text-4xl font-bold">36%</p>
            <p>of world's rabies deaths</p>
          </div>
          <div>
            <p className="text-4xl font-bold">20,000</p>
            <p>deaths every year in India</p>
          </div>
          <div>
            <p className="text-4xl font-bold">30-60%</p>
            <p>victims are children</p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Home;