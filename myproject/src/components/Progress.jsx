import React from 'react'

const Progress = () => {
  return (
    <div>
      <div style={{width: 920 , marginLeft: 100}}
  aria-label="Example with label"
  aria-valuemax="100"
  aria-valuemin="0"
  aria-valuenow="50"
  className="progress"
  role="progressbar">
  <div
    className="progress-bar"
    style={{
      width: "75%",
      
    }}>
    75%
  </div>
</div>
    </div>
  )
}

export default Progress
