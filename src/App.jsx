import { Routes, Route } from 'react-router-dom'
import './App.css'

import Layout from './Layout'
import Home from './pages/Home'
import Materias from './pages/Materias'
import MateriaDetail from './pages/MateriaDetail'
import NuevaMateria from './pages/NuevaMateria'
import NuevaTarea from './pages/NuevaTarea'
import Perfil from './pages/Perfil'
import useLocalStorage from './utils/useLocalStorage'

function App() {
  const [userSettings, setUserSettings] = useLocalStorage('nesstask_userSettings', {
    name: 'Camila',
    university: 'IBERO',
    email: 'camila.diaz@ibero.edu',
    career: 'Ingeniería en Ciencia de Datos',
    avatar: ''
  })

  const [tasks, setTasks] = useLocalStorage('nesstask_tasks', () => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const d = (offset) => {
      const date = new Date(today)
      date.setDate(date.getDate() + offset)
      return date.toISOString().split('T')[0]
    }
    return [
      { id: 1, title: 'Parcial 2 — ejercicios cap. 4', subjects: ['Cálculo'], dueDate: d(0), status: 'pending', notes: '' },
      { id: 2, title: 'Ensayo comparativo', subjects: ['Inglés'], dueDate: d(1), status: 'pending', notes: '' },
      { id: 3, title: 'Laboratorio', subjects: ['Física'], dueDate: d(2), status: 'pending', notes: '' },
      { id: 4, title: 'Proyecto final', subjects: ['Diseño web'], dueDate: d(-5), status: 'completed', notes: '' }
    ]
  })

  const [materials, setMaterials] = useLocalStorage('nesstask_materials', [
    { id: 1, name: 'Cálculo', color: '#7F5AF0' },
    { id: 2, name: 'Inglés', color: '#2CB67D' },
    { id: 3, name: 'Física', color: '#FACC15' },
    { id: 4, name: 'Diseño web', color: '#FF7043' }
  ])

  const toggleTaskStatus = (taskId) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, status: task.status === 'completed' ? 'pending' : 'completed' }
          : task
      )
    )
  }

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId))
  }

  const updateTask = (taskId, updatedFields) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, ...updatedFields } : task
      )
    )
  }

  return (
    <Layout userSettings={userSettings} materials={materials}>
      <Routes>
        <Route path="/" element={<Home tasks={tasks} userSettings={userSettings} onToggleTask={toggleTaskStatus} onDeleteTask={deleteTask} />} />
        <Route path="/materias" element={<Materias materials={materials} setMaterials={setMaterials} tasks={tasks} setTasks={setTasks} onToggleTask={toggleTaskStatus} onDeleteTask={deleteTask} />} />
        <Route path="/materia/:id" element={<MateriaDetail materials={materials} tasks={tasks} onToggleTask={toggleTaskStatus} onDeleteTask={deleteTask} />} />
        <Route path="/nueva-materia" element={<NuevaMateria setMaterials={setMaterials} />} />
        <Route path="/nueva-tarea" element={<NuevaTarea setTasks={setTasks} updateTask={updateTask} materials={materials} />} />
        <Route path="/perfil" element={<Perfil userSettings={userSettings} setUserSettings={setUserSettings} />} />
      </Routes>
    </Layout>
  )
}

export default App
