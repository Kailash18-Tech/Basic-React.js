import React, { useState } from 'react'
import PasswordChecker from './PasswordChecker';

function UserReg() {
    const[user,setUser]=useState(

        {   name:"",
            passsword:"",
            email:"",
            dob:""
        })
        const[loading,setLoading]=useState(false)
        const handlesubmit=(e)=>{
            e.preventDefault();
            setLoading(true);

        }
  return (
    <div>
          <form onSubmit={handlesubmit}>
              <label>Name :  </label>
              <input type='text' placeholder='Enter Name' value={user.name} 
              onChange={(e)=>setUser({...user,name:e.target.value})}/>
              <br/>    <br/>

               <label>password :  </label>
              <input type='password' placeholder='Enter password' value={user.passsword} 
              onChange={(e)=>setUser({...user,passsword:e.target.value})}/>
              <br/>    <br/>
              
               <label>Email :  </label>
              <input type='email' placeholder='Enter email' value={user.email} 
              onChange={(e)=>setUser({...user,email:e.target.value})}/>    
              <br/>    <br/>

               <label>DOB :  </label>
              <input type='date' placeholder='Enter DOB' value={user.dob} 
              onChange={(e)=>setUser({...user,dob:e.target.value})}/>
             <input type='submit'/>
          </form>
          <h1>USER INFO</h1>
          {loading && <>        
       
          <h3><strong>Name :</strong> {user.name}</h3>
          <h3><strong>password : </strong>{user.Password}</h3>
          <h3><strong>Email : </strong>{user.email}</h3>
          <h3><strong>DOB : </strong>{user.dob}</h3>
          </>
          }
    </div>
  )
}

export default UserReg

