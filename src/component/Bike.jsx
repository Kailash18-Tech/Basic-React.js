import React from 'react'
import bikes from './bikes'
import '../App.css'

function Bike() {
  return (
     <div className='container'>
      <h2>Bike Details.....</h2>

      {bikes.map((b, index) => (
              <div key={index} className="car-card">
                <h3>{b.name}</h3>
                <p>Colour: {b.color}</p>
                <p>Price: {b.price}</p>
                <img src={b.img}  />
              </div>
            ))}
    </div>
  )
}

export default Bike
