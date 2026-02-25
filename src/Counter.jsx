import { useState } from "react"

 export default function Batsman () {
 const [runs,setRuns] =useState(0)
 const [four,setFour] =useState(0)
 const [six,setSix] =useState(0)


 const handleSingle = () =>{
     const upDateRuns = runs + 1;
     setRuns(upDateRuns);
 }

 const handleFour = () =>{
    const upDateRuns = runs + 4;
    const upDateFour = four + 1;
    setFour(upDateFour)
    setRuns(upDateRuns)
 }


 const handleSix = () =>{
    const upDateRuns = runs + 6;
    const upDateSix = six + 1;
    setSix(upDateSix)
    setRuns(upDateRuns)
 }


    return( 
        <div className="card-2">  
        <h2>Bangladeshi:- Batsman</h2>
        {
            runs > 50 && <p>Congraturetion ! You hit 50 </p>
        }
        <h2>Score:{runs}</h2>
        <h4>Four:{four}</h4>
        {
            four > 10 && <p>you hit 10 fours</p>
        }
        <h4>Six:{six}</h4>
        {
            six > 10 && <p>You hit 10 six</p>
        }



        <button onClick={handleSingle} className="btn">Single</button>
        <button onClick={handleFour} className="btn">4Four</button>
        <button onClick={handleSix} className="btn">6Six</button>
       </div>
    )
 }