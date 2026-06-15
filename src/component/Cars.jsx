import React from 'react'
import car1 from './car1'
import '../App.css'


function Cars() {
  return (
    <div className='container'>
      <h2>Car Details.....</h2>

      {car1.map((car, index) => (
        <div key={index} className="car-card">
          <h3>{car.name}</h3>
          <p>Colour: {car.color}</p>
          <p>Price: {car.price}</p>
          <img src={car.img}  />
        </div>
      ))}
    </div>
  )
}

export default Cars