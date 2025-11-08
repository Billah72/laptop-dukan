import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import ImageSlider from './components/ImageSlider'
import Laptop from './components/Laptop'




function App() {

  return (
    <div>
      <Navbar/>
      <ImageSlider/>
      <Laptop/>
    </div>
  )
}

export default App
