import React, { useState } from 'react'

function DeviceSetup() {
  const [deviceType, setDeviceType] = useState('')
  const [setupSteps, setSetupSteps] = useState([])

  const deviceTypes = [
    'Smartphone', 
    'Tablet', 
    'Computer', 
    'Smart TV'
  ]

  const handleDeviceSelect = (type) => {
    // Simulate fetching setup steps based on device type
    const steps = {
      'Smartphone': [
        'Power on the device',
        'Connect to Wi-Fi',
        'Set up basic accessibility features',
        'Install essential apps'
      ],
      'Tablet': [
        'Charge the device fully',
        'Connect to Wi-Fi',
        'Set up large text mode',
        'Configure simple home screen'
      ],
      // Add more device types and their setup steps
    }

    setDeviceType(type)
    setSetupSteps(steps[type] || [])
  }

  return (
    <div className="device-setup senior-friendly">
      <h2>Device Setup Wizard</h2>
      <div className="device-selection">
        {deviceTypes.map(type => (
          <button 
            key={type} 
            onClick={() => handleDeviceSelect(type)}
            className={deviceType === type ? 'selected' : ''}
          >
            {type}
          </button>
        ))}
      </div>
      
      {setupSteps.length > 0 && (
        <div className="setup-steps large-text">
          <h3>Setup Steps for {deviceType}</h3>
          <ol>
            {setupSteps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}

export default DeviceSetup