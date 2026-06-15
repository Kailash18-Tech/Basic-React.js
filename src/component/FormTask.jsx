import React, { useState } from 'react'

function FormTask() {
    const[user,setUser]=useState(
        {
            firstname:"",
            lastname :"",
            email:"",
            dob:"",
            phoneno: "",
            course:"",
            peroid:""         
       })
  return (
    <div>
         <form style={{textAlign:'left'}}>
            <label>First Name</label>
             <label>Last Name</label>
            <br />
            <input type='text' placeholder='Enter Your First Name'/>
            <input type='text' placeholder='Enter Your Last Name'/>
            <br /><br />
            
            <label>Email</label>
            <input type='email' placeholder='Email'/>
            <br /><br />

            <label>Date of Birth</label>
            <input type='date'/>
            <br /><br />

            <label>Phone/Mobile</label>
            <input type='number' placeholder='Mobile Number'/>
            <br /><br />

            <label>Choose the course you want to enroll</label><br />
            <select><option>--select--</option>
                <option>JAVA</option>
                 <option>DBMS</option>
                  <option>REACT</option>
                   <option>C++</option>
                    <option>PYTHON</option>
            </select><br /><br />
            <label>Preferred Course Duration</label>
            <input type='radio' name='a' value='ab'/>6 Month
              <input type='radio' name='a' value='bb'/>12 Month


         </form>
    </div>
  )
}

export default FormTask
