import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav>
      <div className="logo">TechBuddy</div>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/device-setup">Device Setup</Link></li>
        <li><Link to="/support">Get Support</Link></li>
        <li><Link to="/profile">My Profile</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar