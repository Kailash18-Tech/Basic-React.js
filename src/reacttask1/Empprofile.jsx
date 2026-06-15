import React from 'react'

function Empprofile() {
    let name="Kailash";
    let empid="WIPROL320";
    let dept="GLOBAL IT INFRASRUCTURE";
  return (
    <div style={{ border:'1px solid black',backgroundColor:'sandal',padding:'5px',textAlign:'left'}}>
      <h3> Employee Profile  </h3>
     <div style={{marginLeft:'4px'}}><p>Name: {name}</p>
      <p>Employee ID: {empid}</p>
      <p>Department: {dept}</p>
      </div>
    </div>
  )
}

export default Empprofile
