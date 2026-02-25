 
 
import './App.css'
import Batsman from './Counter'

function App() {
    
  const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
                    .then(res => res.json())

  return (
    <>
      
      <h1>Vite + React</h1>
      <Batsman></Batsman>
     
       
    </>
  )
}

export default App
