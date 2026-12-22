import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
      <Navbar />
      <Navbar />
      <Card /> 
      <Card />
    </div>
  )
}

export default App

//We always use className instead of class alone
// We always use component based staructure as app.jsx must be empty
// only a particular component will be rerenderd instead of whole application

//<Card /> autmatically imports (Acted as a function can be resued )

// keeping the same card with different data inside can be done by props


