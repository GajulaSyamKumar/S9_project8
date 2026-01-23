import { BrowserRouter, Route, Routes } from "react-router-dom"
import Master from "./components/Master"
import Navbar from "./components/Navbar"
import Temperature from "./components/Temperature"
import Education from "./components/Education"
import Foodrecipe from "./components/Foodrecipe"
import Population from "./components/Population"
import WaterResources from "./components/WaterResources"

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Master />} />
          <Route path="/temperature" element={<Temperature />} />
          <Route path="/Population" element={<Population />} />
          <Route path="/Education" element={<Education />} />
          <Route path="/Foodrecipe" element={<Foodrecipe />} />
          <Route path="/water-resources" element={<WaterResources />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App