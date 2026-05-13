import { useState } from 'react'

function App() {
  const [jokes, setJoker] = useState([])


  return (
    <>
      <h1 className="bg-blue-300 text-white p-4 text-center text-xl font-bold shadow-md">
        MERN Stack Jokes {jokes.length}
      </h1>

    </>
  );
}

export default App
