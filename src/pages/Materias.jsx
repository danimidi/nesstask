import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MoreVertical, ChevronDown } from 'lucide-react'
import './Materias.css'

function Materias({ materials, tasks, onToggleTask }) {
  const [expandedMaterial, setExpandedMaterial] = useState(null)

  const toggleMaterial = (materialId) => {
    setExpandedMaterial(expandedMaterial === materialId ? null : materialId)
  }

  const getTasksForMaterial = (materialName) => {
    return tasks.filter(task => task.subjects.includes(materialName))
  }

  return (
    <div className="materias">
      {/* Header */}
      <div className="materias-header">
        <h2>Tus Materias</h2>
        <Link to="/nueva-materia" className="new-materia-btn">
          + NUEVA MATERIA
        </Link>
      </div>

      {/* Materials List */}
      <div className="materias-list">
        {materials && materials.map(material => {
          const materialTasks = getTasksForMaterial(material.name)
          const isExpanded = expandedMaterial === material.id

          return (
            <div key={material.id} className={`materia-card ${isExpanded ? 'expanded' : ''}`}>
              {/* Card Header - Clickable */}
              <button 
                className="materia-header-btn"
                onClick={() => toggleMaterial(material.id)}
              >
                <div className="materia-header">
                  <h3>{material.name}</h3>
                  <div className="materia-icons">
                    <ChevronDown 
                      size={20} 
                      className={`chevron ${isExpanded ? 'expanded' : ''}`}
                    />
                    <div 
                      className="materia-options"
                      role="button"
                      tabIndex={0}
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') e.stopPropagation() }}
                    >
                      <MoreVertical size={20} />
                    </div>
                  </div>
                </div>
              </button>

              {/* Card Content */}
              <div className="materia-content">
                <div className="pending-badge">
                  <span className="pending-count">{materialTasks.filter(t => t.status === 'pending').length}</span>
                  <span className="pending-text">pendientes</span>
                </div>
              </div>

              {/* Expandable Tasks Section */}
              {isExpanded && (
                <div className="materia-expanded">
                  <div className="materia-tasks-list">
                    {materialTasks.length > 0 ? (
                      <div className="tasks-container">
                        <h4 className="tasks-title">Tareas de {material.name}</h4>
                        {materialTasks.map(task => (
                          <div key={task.id} className="task-item-expanded">
                            <div className="task-checkbox">
                              <input
                                type="checkbox"
                                id={`mat-task-${task.id}`}
                                checked={task.status === 'completed'}
                                onChange={() => onToggleTask(task.id)}
                              />
                              <label htmlFor={`mat-task-${task.id}`}></label>
                            </div>
                            <div className="task-info">
                              <p className="task-title">{task.title}</p>
                              <div className="task-meta-expanded">
                                <span className={`status-badge ${task.status}`}>
                                  {task.status === 'completed' ? '✓ Completada' : 'Pendiente'}
                                </span>
                                <span className={`task-date-expanded ${task.dueDate === 'Hoy' ? 'urgent' : task.dueDate === 'Mañana' ? 'warning' : ''}`}>{task.dueDate}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="no-tasks">
                        <p>No hay tareas en esta materia</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="materia-footer">
                <span className="task-status">{materialTasks.length} tareas</span>
                <Link to={`/materia/${material.id}`} className="view-detail-link">
                  Ver todo
                </Link>
              </div>
            </div>
          )
        })}
      </div>

      {/* Archived Materials */}
      <div className="archived-section">
        <button className="archived-toggle">
          Ver materias archivadas
        </button>
      </div>
    </div>
  )
}

export default Materias