import React from 'react'
      
function Welcome1() {

    const hour=new Date().getHours();
      const greetings=hour<12?"Good Morning":hour<18?"Good Afternoon":"Good Evening";
  return (
    <div>

       <h1><strong>{greetings}!</strong></h1>
      <h1><strong>Welcome to your <br/><br/>Wipro Dashboard</strong></h1>
    </div>

  )
}

export default Welcome1
