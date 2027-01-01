import React from 'react'
import { useState ,useEffect } from 'react'
function App() {
  const [joke,setJoke] = useState({})
async function generateJoke(){
const data = await fetch("https://v2.jokeapi.dev/joke/Any")
const joke = await data.json()
setJoke(joke)
}

useEffect(()=>{
  generateJoke()
},[])

  return (
    <div>
      <h1>{joke.setup}</h1>
      <p>{joke.delivery}</p>
      <button onClick = {generateJoke}>Generate Joke</button>
    </div>
  )
}

export default App
