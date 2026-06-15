import React, { useEffect, useState } from 'react'

function FetchUser() {
     const[user,setUser]=useState([])
     useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res=>res.json())
        .then(data=>setUser(data))
     },[])
  return (
    <table style={{border: '1px solid white'}} >
       <tr>
        <th  style={{border:'1px solid white'}}>Index</th>
          <th  style={{border:'1px solid white'}}>NAME</th>
          <th  style={{border:'1px solid white'}}>Username</th>
          <th  style={{border:'1px solid white'}}>Email</th>
       </tr>
        {
        user.map((u,index)=>(
        <tr>
           <td  style={{border:'1px solid white'}}>{index+1}</td>
           <td style={{border:'1px solid white'}}>{u.name}</td>
            <td  style={{border:'1px solid white'}}>{u.username}</td>
             <td  style={{border:'1px solid white'}}>{u.email}</td>
       </tr>

    ))}
     </table>
  )
}

export default FetchUser
