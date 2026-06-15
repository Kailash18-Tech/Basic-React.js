import React from 'react'
import trucks from './trucks'
import '../App.css'

function Truck() {
  return (
   <div className='container'>
      <h2>Truck Details.....</h2>

      {trucks.map((t, index) => (
              <div key={index} className="car-card">
                <h3>{t.name}</h3>
                <p>Colour: {t.color}</p>
                <p>Price: {t.price}</p>
                <img src={t.img}  />
              </div>
            ))}
    </div>
  )
}

export default Truck
