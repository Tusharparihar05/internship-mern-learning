import React from 'react'
import Blog from './components/Blog';
import Header from './components/Header';

function App() {
    const title = "React Js introduction";
    const description = "React is SPA UI Library";
    const author = "@Tushar"  
    return (
  <>
<Blog title ={title} description = {description} author = {author} bgColor = "pink">
    <h1>This is Blog Dashboard article 1</h1>
    </Blog>
   <Blog title ="NodeJS" description = "Node js environment" author = "Dan" bgColor = "green">
        <h1>This is Blog Dashboard article 2</h1>
    
    </Blog>
   <Blog title = "NextJs" description = "Random" author = "yiie" bgColor = "Orange">
    <h1>This is Blog Dashboard article 3</h1>
    
    
    </Blog>
   <Header/>
    </>
    )
  
}

export default App
