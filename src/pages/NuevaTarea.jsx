import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { todayStr } from '../utils/dateHelpers'
import './NuevaTarea.css'

function NuevaTarea({ setTasks, updateTask, materials }) {
  const navigate = useNavigate()
  const location = useLocation()
  const editTask = location.state?.editTask
  const preselectedMaterial = location.state?.selectedMaterial || ''
  const [title, setTitle] = useState(editTask?.title || '')
  const [selectedMaterial, setSelectedMaterial] = useState(editTask?.subjects?.[0] || preselectedMaterial)
  const [dueDate, setDueDate] = useState(editTask?.dueDate || todayStr())
  const [notes, setNotes] = useState(editTask?.notes || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim() && selectedMaterial) {
      if (editTask) {
        updateTask(editTask.id, {
          title: title.trim(),
          subjects: [selectedMaterial],
          dueDate,
          notes: notes.trim()
        })
      } else {
        const newTask = {
          id: Date.now(),
          title: title.trim(),
          subjects: [selectedMaterial],
          dueDate,
          status: 'pending',
          notes: notes.trim()
        }
        setTasks(prev => [newTask, ...prev])
      }
      navigate(-1)
    }
  }

  return (
    <div className="nueva-tarea">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={24} />
        </button>
        <h2>{editTask ? 'Editar Tarea' : 'Nueva Tarea'}</h2>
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
            {materials && materials.filter(m => !m.archived).map(mat => (
              <option key={mat.id} value={mat.name}>
                {mat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Fecha de vencimiento</label>
          <input
            type="date"
            id="dueDate"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="notes">Notas (opcional)</label>
          <textarea
            id="notes"
            placeholder="Detalles adicionales..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />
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
