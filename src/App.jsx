import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Footer from './components/Footer'

function App() {

  return (
    <>
      <div>
        <h1>Nathaniel Petersen</h1>
        <p>Computer Engineering Student</p>
      </div>

      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <Skills></Skills>
      <Projects></Projects>
      <Footer></Footer>
    </>
  )
}

export default App
