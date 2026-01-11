import Dashboard from "./pages/Dashboard"
import './App.css'
import Signup from "./pages/Signup"
import Signin from "./pages/Signin"
import { Route, Routes } from "react-router-dom"

function App() {
  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/signin" element={<Signin />} />
    </Routes>
  )
}

export default App
