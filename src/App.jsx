import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'

import Layout from './Layout'
import Home from './pages/Home'
import Materias from './pages/Materias'
import MateriaDetail from './pages/MateriaDetail'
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

  const toggleTaskStatus = (taskId) => {
    setTasks(prev => {
      const taskToToggle = prev.find(t => t.id === taskId)
      if (taskToToggle) {
        const newStatus = taskToToggle.status === 'completed' ? 'pending' : 'completed'
        const delta = newStatus === 'pending' ? 1 : -1
        setMaterials(prevMaterials =>
          prevMaterials.map(mat =>
            taskToToggle.subjects.includes(mat.name)
              ? { ...mat, pending: Math.max(0, mat.pending + delta) }
              : mat
          )
        )
      }
      return prev.map(task =>
        task.id === taskId
          ? { ...task, status: task.status === 'completed' ? 'pending' : 'completed' }
          : task
      )
    })
  }

  return (
    <Layout userSettings={userSettings} materials={materials}>
      <Routes>
        <Route path="/" element={<Home tasks={tasks} userSettings={userSettings} onToggleTask={toggleTaskStatus} />} />
        <Route path="/materias" element={<Materias materials={materials} tasks={tasks} onToggleTask={toggleTaskStatus} />} />
        <Route path="/materia/:id" element={<MateriaDetail materials={materials} tasks={tasks} onToggleTask={toggleTaskStatus} />} />
        <Route path="/nueva-materia" element={<NuevaMateria setMaterials={setMaterials} />} />
        <Route path="/nueva-tarea" element={<NuevaTarea setTasks={setTasks} materials={materials} setMaterials={setMaterials} />} />
        <Route path="/perfil" element={<Perfil userSettings={userSettings} setUserSettings={setUserSettings} />} />
      </Routes>
    </Layout>
  )
}

export default App
