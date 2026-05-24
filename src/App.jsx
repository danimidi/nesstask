import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'

import Layout from './Layout'
import Home from './pages/Home'
import Materias from './pages/Materias'
import NuevaMateria from './pages/NuevaMateria'
import NuevaTarea from './pages/NuevaTarea'
import Perfil from './pages/Perfil'

function App() {
  const [userSettings, setUserSettings] = useState({
    name: 'Camila',
    university: 'IBERO',
    email: 'camila.diaz@ibero.edu',
    career: 'Ingeniería en Ciencia de Datos',
    userCode: 'CD'
  })

  const [tasks, setTasks] = useState([
    { id: 1, title: 'Parcial 2 — ejercicios cap. 4', subjects: ['Cálculo'], dueDate: 'Hoy', status: 'pending' },
    { id: 2, title: 'Ensayo comparativo', subjects: ['Inglés'], dueDate: 'Mañana', status: 'pending' },
    { id: 3, title: 'Laboratorio', subjects: ['Física'], dueDate: 'En 2 días', status: 'pending' },
    { id: 4, title: 'Proyecto final', subjects: ['Diseño web'], dueDate: 'Completada', status: 'completed' }
  ])

  const [materials, setMaterials] = useState([
    { id: 1, name: 'Cálculo', pending: 3, color: '#7F5AF0' },
    { id: 2, name: 'Inglés', pending: 3, color: '#2CB67D' },
    { id: 3, name: 'Física', pending: 3, color: '#FACC15' },
    { id: 4, name: 'Diseño web', pending: 2, color: '#FF7043' }
  ])

  return (
    <Layout userSettings={userSettings} tasks={tasks} materials={materials}>
      <Routes>
        <Route path="/" element={<Home tasks={tasks} materials={materials} userSettings={userSettings} />} />
        <Route path="/materias" element={<Materias materials={materials} tasks={tasks} />} />
        <Route path="/nueva-materia" element={<NuevaMateria setMaterials={setMaterials} />} />
        <Route path="/nueva-tarea" element={<NuevaTarea setTasks={setTasks} materials={materials} />} />
        <Route path="/perfil" element={<Perfil userSettings={userSettings} setUserSettings={setUserSettings} />} />
      </Routes>
    </Layout>
  )
}

export default App
