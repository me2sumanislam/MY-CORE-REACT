export default function HandleClick (){
  const handleClick = () =>{
alert('Hi ! iam jsx some one call me ')
  }

const AddFive = (num) =>{
const newNum = num + 5;
alert(newNum);
}

    return(
              <div>
              <button onClick={handleClick}>Clicked</button>
              <button onClick={()=>AddFive(45)}>AddFive</button>
              </div>
    )
}