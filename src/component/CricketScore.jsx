import React, { useEffect, useState } from 'react'

function CricketScore() {

    const[runs,setRuns]=useState(0);
    const[overs,setOvers]=useState(0);
    const[wickets,setWickets]=useState(0);
    const[matchStatus,setMatchStatus]=useState("Live");


    useEffect(()=>{
        const intervalID=setInterval(()=>{
            setRuns((prevrun)=>prevrun+Math.floor(Math.random()*7))
            if(Math.random()>0.8){
                setWickets((prewic)=>prewic+1);
            }
            setOvers((prevover)=>+(prevover+0.5).toFixed(1))
        },1000)

         const timeOut =setTimeout(()=>{
            clearInterval(intervalID);
            setMatchStatus("Match Ended")
         },10000)

         return ()=>{
            clearInterval(intervalID)
            clearTimeout(timeOut);
          }
        },[])
  
  return (
    <div className='container'>
         <h1>🏏🏏Cricket Score Update</h1>
         <h2><strong>Status:</strong>{matchStatus}</h2>

         <div className='scorecard'>
            <h3><strong>India vs Australia</strong></h3>
               <p><strong>Runs:</strong>{runs}</p>
               <p><strong>Wickets:</strong>{wickets}</p>
               <p><strong>Overs:</strong>{overs}</p>
         </div>
    </div>
  )
}

export default CricketScore
