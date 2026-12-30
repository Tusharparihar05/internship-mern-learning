import React from 'react'
import Header from './Header'

export default function Blog({title,description,author,bgColor,children}) {
  return (
    <div style = {{width:"900px",height:"100%",border:"2px solid red",backgroundColor :bgColor}}>
        {children}
      <h1>Title : {title} </h1>
      <h1>Description : {description}</h1>
      <h1>Author : {author}</h1>
       <Header logo ="tusharlogo">
        <h1>My name is Hello World</h1>
        </Header>
    </div>
  )
}
