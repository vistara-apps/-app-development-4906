import React, { useState } from 'react'

function UserProfile() {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    age: '',
    devices: []
  })

  const handleProfileUpdate = () => {
    // In a real app, this would send updates to backend
    console.log('Profile Updated:', profile)
  }

  return (
    <div className="user-profile senior-friendly">
      <h2>My TechBuddy Profile</h2>
      
      <div className="profile-form">
        <input 
          type="text" 
          placeholder="Full Name"
          value={profile.name}
          onChange={(e) => setProfile({...profile, name: e.target.value})}
          className="large-text"
        />
        
        <input 
          type="email" 
          placeholder="Email Address"
          value={profile.email}
          onChange={(e) => setProfile({...profile, email: e.target.value})}
          className="large-text"
        />
        
        <input 
          type="number" 
          placeholder="Age"
          value={profile.age}
          onChange={(e) => setProfile({...profile, age: e.target.value})}
          className="large-text"
        />
        
        <button onClick={handleProfileUpdate}>
          Update Profile
        </button>
      </div>
    </div>
  )
}

export default UserProfile