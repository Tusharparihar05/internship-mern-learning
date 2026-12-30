import React from 'react'
import Comp2 from './Comp2'

function Comp1(props) {
  return (
    <div>
      <h1>I am a component 1</h1>
      <h1>My name is {props.name}</h1>
      <h1>My age is {props.age}</h1>
      <Comp2 name = {props.name} age = {props.age} email = "t@gmail.com"/>
    </div>
  )
}

export default Comp1
