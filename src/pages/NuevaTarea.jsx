import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import './NuevaTarea.css'

function NuevaTarea({ setTasks, materials, setMaterials }) {
  const navigate = useNavigate()
  const location = useLocation()
  const preselectedMaterial = location.state?.selectedMaterial || ''
  const [title, setTitle] = useState('')
  const [selectedMaterial, setSelectedMaterial] = useState(preselectedMaterial)
  const [dueDate, setDueDate] = useState('Hoy')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim() && selectedMaterial) {
      const newTask = {
        id: Date.now(),
        title: title,
        subjects: [selectedMaterial],
        dueDate: dueDate,
        status: 'pending'
      }
      setTasks(prev => [...prev, newTask])
      setMaterials(prev =>
        prev.map(mat =>
          mat.name === selectedMaterial
            ? { ...mat, pending: mat.pending + 1 }
            : mat
        )
      )
      navigate('/')
    }
  }

  return (
    <div className="nueva-tarea">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={24} />
        </button>
        <h2>Nueva Tarea</h2>
        <div style={{ width: 24 }}></div>
      </div>

      <form onSubmit={handleSubmit} className="tarea-form">
        <div className="form-group">
          <label htmlFor="title">Nombre de la tarea</label>
          <input
            type="text"
            id="title"
            placeholder="Escribe aquí..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="material">Materia</label>
          <select
            id="material"
            value={selectedMaterial}
            onChange={(e) => setSelectedMaterial(e.target.value)}
            required
          >
            <option value="">Selecciona una materia</option>
            {materials && materials.map(mat => (
              <option key={mat.id} value={mat.name}>
                {mat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Fecha de vencimiento</label>
          <select
            id="dueDate"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          >
            <option value="Hoy">Hoy</option>
            <option value="Mañana">Mañana</option>
            <option value="En 2 días">En 2 días</option>
            <option value="En 1 semana">En 1 semana</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={() => navigate(-1)}>
            Cancelar
          </button>
          <button type="submit" className="btn-submit">
            Guardar
          </button>
        </div>
      </form>
    </div>
  )
}

export default NuevaTarea
