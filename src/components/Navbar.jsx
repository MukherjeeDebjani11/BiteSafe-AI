import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="bg-red-600 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">🐾 Rabies Alert</h1>
      <div className="flex gap-6">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/report" className="hover:underline">Report</Link>
        <Link to="/hospitals" className="hover:underline">Hospitals</Link>
        <Link to="/map" className="hover:underline font-semibold">🗺️ Live Map</Link>
      </div>
    </nav>
  )
}

export default Navbar;