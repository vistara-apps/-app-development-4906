import React, { useState } from 'react'

function Support() {
  const [supportType, setSupportType] = useState('')
  const [issueDescription, setIssueDescription] = useState('')

  const supportOptions = [
    'Video Call Support',
    'Self-Guided Tutorial',
    'Email Support'
  ]

  const handleSupportRequest = () => {
    // In a real app, this would trigger the actual support process
    console.log('Support Request:', {
      type: supportType,
      issue: issueDescription
    })
  }

  return (
    <div className="support senior-friendly">
      <h2>Get Tech Support</h2>
      
      <div className="support-type-selection">
        {supportOptions.map(type => (
          <button 
            key={type} 
            onClick={() => setSupportType(type)}
            className={supportType === type ? 'selected' : ''}
          >
            {type}
          </button>
        ))}
      </div>

      <textarea 
        placeholder="Describe your tech issue here..."
        value={issueDescription}
        onChange={(e) => setIssueDescription(e.target.value)}
        className="large-text"
      />

      <button 
        onClick={handleSupportRequest}
        disabled={!supportType || !issueDescription}
      >
        Submit Support Request
      </button>
    </div>
  )
}

export default Support