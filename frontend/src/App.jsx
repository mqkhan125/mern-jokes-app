import { useState } from 'react'
import './App.css'

function App() {
  const [jokes, setJoker] = useState([])

  return (
   <>
   <h1>MERN Stack Jokes {jokes.length}</h1>
   </>
  )
}

export default App
