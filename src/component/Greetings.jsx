import React from 'react'

function Greetings() {

    const hour=new Date().getHours();
    const greetings =hour<12?"Good Morning":hour<18?"Good Afternoon":"Good Evening";
  return (
    <div>
     
    </div>
  )
}

export default Greetings
