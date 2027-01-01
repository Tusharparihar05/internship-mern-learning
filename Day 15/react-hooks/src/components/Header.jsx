import React from 'react'

export default function Header({logo,children}) {
  return (
    <div>
        <p>{logo}</p>
        {children}
      <h1>I am Header Component</h1>
    </div>
  )
}
