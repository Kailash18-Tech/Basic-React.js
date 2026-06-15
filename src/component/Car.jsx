import React from 'react'

function Car() {
    const car ={
        name:"Wolkswagen",
        model:"Skoda",
        color:"red"
    }
  return (
    <div>
      <h3> Car Details</h3>
      <img src ="https://i.ytimg.com/vi/WopxkU1hpdU/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBu_xFhx3SOucXDJuUul6FTyYhAxQ"></img>
      <p>name:{car.name}</p>
      <p>model:{car.model}</p>
      <p>color:{car.color}</p>

    </div>
  )
}

export default Car
