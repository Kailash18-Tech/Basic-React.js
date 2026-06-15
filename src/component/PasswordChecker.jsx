import React, { useEffect, useState } from 'react'

function PasswordChecker() {

      const[pass,setPass]=useState("");
      const[msg,setMsg]=useState("");
      useEffect(()=>{
        if(pass.length<8){
            setMsg("too short");
        }
        else{
            setMsg("Accepted");
        }
      })
  return (
    <div>
      <input type='password'
       onChange={(e)=>setPass(e.target.value)}
       placeholder='Enter password'/>
       <p>{msg}</p>
    </div>
  )
}

export default PasswordChecker
