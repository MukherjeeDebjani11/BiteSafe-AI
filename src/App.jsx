import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import ReportForm from "./pages/ReportForm"
import Hospitals from "./pages/Hospitals"
import Navbar from "./components/Navbar"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/report" element={<ReportForm />} />
        <Route path="/hospitals" element={<Hospitals />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;