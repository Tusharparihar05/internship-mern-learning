import React from 'react'
import Comp3 from './Comp3'

function Comp2(props) {
  return (
    <div>
        <h1>I am a component 2</h1>
        <h1>My email is {props.email}</h1>
        <Comp3 name = {props.name} age = {props.age}/>
    </div>
  )
}

export default Comp2
