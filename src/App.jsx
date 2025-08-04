import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import DeviceSetup from './pages/DeviceSetup'
import Support from './pages/Support'
import UserProfile from './pages/UserProfile'

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/device-setup" element={<DeviceSetup />} />
        <Route path="/support" element={<Support />} />
        <Route path="/profile" element={<UserProfile />} />
      </Routes>
    </div>
  )
}

export default App