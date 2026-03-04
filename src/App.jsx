import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Projects from './pages/Projects'
import GameDev from './pages/GameDev'

const App = () => {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/gamedev" element={<GameDev />} />
    </Routes>
    <Footer />
    </>
  )
}

export default App