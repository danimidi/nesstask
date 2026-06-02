import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Plus, Edit2, Trash2, FileText } from 'lucide-react'
import { formatDueDate, getDateClass } from '../utils/dateHelpers'
import './MateriaDetail.css'

function MateriaDetail({ materials, tasks, onToggleTask, onDeleteTask }) {
  const { id } = useParams()
  const navigate = useNavigate()

  const material = materials.find(m => m.id === Number(id))
  const materialTasks = tasks.filter(t => material && t.subjects.includes(material.name))

  if (!material) {
    return (
      <div className="materia-detail">
        <div className="detail-header">
          <button className="back-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={24} />
          </button>
          <h2>Materia no encontrada</h2>
          <div style={{ width: 24 }}></div>
        </div>
        <div className="detail-empty">
          <p>La materia que buscas no existe.</p>
          <Link to="/materias" className="back-link">Volver a materias</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="materia-detail">
      {/* Header */}
      <div className="detail-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={24} />
        </button>
        <h2>{material.name}</h2>
        <Link
          to={`/nueva-tarea`}
          state={{ selectedMaterial: material.name }}
          className="new-task-icon"
        >
          <Plus size={24} />
        </Link>
      </div>

      {/* Pending count */}
      <div className="detail-summary">
        <div className="pending-badge">
          <span className="pending-count">{materialTasks.filter(t => t.status === 'pending').length}</span>
          <span className="pending-text">pendientes</span>
        </div>
        <span className="total-text">{materialTasks.length} tareas en total</span>
      </div>

      {/* Tasks list */}
      <div className="detail-tasks">
        <h3 className="tasks-section-title">
          {materialTasks.length > 0 ? 'Tareas' : 'No hay tareas'}
        </h3>

        {materialTasks.length > 0 ? (
          <div className="tasks-list-detail">
            {materialTasks.map(task => (
              <div
                key={task.id}
                className={`task-item-detail ${task.status === 'completed' ? 'completed' : ''}`}
              >
                <div className="task-checkbox-detail">
                  <input
                    type="checkbox"
                    id={`detail-task-${task.id}`}
                    checked={task.status === 'completed'}
                    onChange={() => onToggleTask(task.id)}
                  />
                  <label htmlFor={`detail-task-${task.id}`}></label>
                </div>
                <div className="task-info-detail">
                  <p className={`task-title-detail ${task.status === 'completed' ? 'done' : ''}`}>
                    {task.title}
                  </p>
                  <div className="task-meta-detail">
                    <span className={`status-badge-detail ${task.status}`}>
                      {task.status === 'completed' ? '✓ Completada' : 'Pendiente'}
                    </span>
                    {task.status !== 'completed' && (
                      <span className={`task-date-detail ${getDateClass(task.dueDate)}`}>{formatDueDate(task.dueDate)}</span>
                    )}
                  </div>
                  {task.notes && (
                    <div className="task-notes-detail">
                      <FileText size={14} />
                      <span>{task.notes}</span>
                    </div>
                  )}
                </div>
                <div className="task-actions-detail">
                  <button
                    className="task-action-btn"
                    onClick={() => navigate('/nueva-tarea', { state: { editTask: task } })}
                    title="Editar tarea"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    className="task-action-btn delete"
                    onClick={() => onDeleteTask(task.id)}
                    title="Eliminar tarea"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="detail-empty">
            <p>No hay tareas en esta materia</p>
            <Link
              to={`/nueva-tarea`}
              state={{ selectedMaterial: material.name }}
              className="create-task-link"
            >
              + Crear primera tarea
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default MateriaDetail
