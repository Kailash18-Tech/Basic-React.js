
import React from 'react'

function Welcome({ name, dept, year }) {
  return (
    <div>
      <h1 style={{ color: 'orange' }}>Welcome to<span style={{ color: 'white' }}> the world</span><span style={{ color: 'green' }}> of {name}</span></h1>
      <p>{name}, Department of {dept}, {year}</p>
    </div>
  )
}

export default Welcome
