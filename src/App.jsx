import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import './App.css'

import Home from './pages/Home'
import Materias from './pages/Materias'

function App() {

  return (
    <>
     <nav>
        <Link to="/">Inicio</Link>
        <Link to="/materias">Materias</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/materias" element={<Materias />} />
      </Routes>
    </>
  )
}

export default App
