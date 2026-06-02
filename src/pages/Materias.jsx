import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MoreVertical, ChevronDown, Plus, Archive, Trash2, Edit2, FileText } from 'lucide-react'
import { formatDueDate, getDateClass } from '../utils/dateHelpers'
import './Materias.css'

function Materias({ materials, setMaterials, tasks, setTasks, onToggleTask, onDeleteTask }) {
  const [expandedMaterials, setExpandedMaterials] = useState([])
  const [openMenuId, setOpenMenuId] = useState(null)
  const [showArchived, setShowArchived] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (openMenuId === null) return
    const handleClickOutside = (e) => {
      if (!e.target.closest('.materia-dropdown') && !e.target.closest('.materia-options')) {
        setOpenMenuId(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [openMenuId])

  const toggleMaterial = (materialId) => {
    setExpandedMaterials(prev =>
      prev.includes(materialId)
        ? prev.filter(id => id !== materialId)
        : [...prev, materialId]
    )
  }

  const getTasksForMaterial = (materialName) => {
    return tasks.filter(task => task.subjects.includes(materialName))
  }

  const handleCreateTask = (materialName) => {
    setOpenMenuId(null)
    navigate('/nueva-tarea', { state: { selectedMaterial: materialName } })
  }

  const handleArchive = (materialId) => {
    setMaterials(prev =>
      prev.map(mat =>
        mat.id === materialId ? { ...mat, archived: !mat.archived } : mat
      )
    )
    setOpenMenuId(null)
  }

  const handleDelete = (materialId) => {
    const material = materials.find(m => m.id === materialId)
    if (material) {
      setTasks(prev => prev.filter(task => !task.subjects.includes(material.name)))
    }
    setMaterials(prev => prev.filter(mat => mat.id !== materialId))
    setOpenMenuId(null)
  }

  const activeMaterials = materials.filter(m => !m.archived)
  const archivedMaterials = materials.filter(m => m.archived)

  const renderMaterialCard = (material) => {
    const materialTasks = getTasksForMaterial(material.name)
    const isExpanded = expandedMaterials.includes(material.id)

    return (
      <div key={material.id} className={`materia-card ${isExpanded ? 'expanded' : ''} ${openMenuId === material.id ? 'menu-open' : ''}`}>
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
                onClick={(e) => {
                  e.stopPropagation()
                  setOpenMenuId(openMenuId === material.id ? null : material.id)
                }}
                onKeyDown={(e) => { 
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.stopPropagation()
                    setOpenMenuId(openMenuId === material.id ? null : material.id)
                  }
                }}
              >
                <MoreVertical size={20} />
              </div>
            </div>
          </div>
        </button>

        {/* Dropdown Menu */}
        {openMenuId === material.id && (
          <div className="materia-dropdown">
            <button className="dropdown-item" onClick={() => handleCreateTask(material.name)}>
              <Plus size={16} />
              Nueva tarea
            </button>
            <button className="dropdown-item" onClick={() => handleArchive(material.id)}>
              <Archive size={16} />
              {material.archived ? 'Desarchivar' : 'Archivar'}
            </button>
            <button className="dropdown-item delete" onClick={() => handleDelete(material.id)}>
              <Trash2 size={16} />
              Eliminar
            </button>
          </div>
        )}

        {/* Card Content */}
        <div 
          className="materia-content"
          role="button"
          tabIndex={0}
          onClick={() => toggleMaterial(material.id)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleMaterial(material.id) }}
        >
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
                          {task.status !== 'completed' && (
                            <span className={`task-date-expanded ${getDateClass(task.dueDate)}`}>{formatDueDate(task.dueDate)}</span>
                          )}
                        </div>
                        {task.notes && (
                          <div className="task-notes-expanded">
                            <FileText size={14} />
                            <span>{task.notes}</span>
                          </div>
                        )}
                      </div>
                      <div className="task-actions-materia">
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

      {/* Active Materials */}
      {activeMaterials.length > 0 ? (
        <div className="materias-list">
          {activeMaterials.map(material => renderMaterialCard(material))}
        </div>
      ) : (
        <div className="empty-materias">
          <div className="empty-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#8B7EC8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              <line x1="8" y1="7" x2="16" y2="7" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </div>
          <h3>No tienes materias</h3>
          <p>Crea tu primera materia para empezar a organizar tus tareas</p>
          <Link to="/nueva-materia" className="empty-cta">
            + CREAR MATERIA
          </Link>
        </div>
      )}

      {/* Archived Materials */}
      {archivedMaterials.length > 0 && (
        <div className="archived-section">
          <button className="archived-toggle" onClick={() => setShowArchived(!showArchived)}>
            {showArchived ? 'Ocultar' : 'Ver'} materias archivadas ({archivedMaterials.length})
          </button>
          {showArchived && (
            <div className="materias-list archived">
              {archivedMaterials.map(material => renderMaterialCard(material))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Materias