import { Link } from 'react-router-dom'
import { formatDueDate, getDateClass, getDatePrefix, isUrgent, todayStr } from '../utils/dateHelpers'
import './Home.css'

function Home({ tasks, userSettings, onToggleTask }) {
  const pendingTasks = tasks.filter(t => t.status === 'pending')
  const completedTasks = tasks.filter(t => t.status === 'completed')
  const totalTasks = tasks.length
  const progress = totalTasks > 0 ? Math.round((completedTasks.length / totalTasks) * 100) : 0

  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const tomorrow = new Date(now)
  tomorrow.setDate(tomorrow.getDate() + 1)

  const isPronto = (dateStr) => {
    if (!dateStr) return false
    const due = new Date(dateStr + 'T00:00:00')
    return due <= tomorrow || isUrgent(dateStr)
  }

  const prontoTasks = pendingTasks
    .filter(t => isPronto(t.dueDate))
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
  const laterTasks = pendingTasks
    .filter(t => !isPronto(t.dueDate))
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))

  return (
    <div className="home">
      {/* Welcome Header */}
      <div className="welcome-header">
        <div className="welcome-text">
          <h2>Bienvenida, {userSettings.name}</h2>
          <p>Tus tareas universitarias</p>
        </div>
        <Link to="/nueva-tarea" className="new-task-btn">
          + Nueva tarea
        </Link>
      </div>

      {/* Task Summary Cards */}
      <div className="summary-section">
        <div className="summary-card">
          <h3>{pendingTasks.length}</h3>
          <p>Tareas pendientes</p>
        </div>
        <div className="summary-row">
          <div className="summary-card small urgent">
            <h3>{prontoTasks.length}</h3>
            <p>Vencen pronto</p>
          </div>
          <div className="summary-card small success">
            <h3>{completedTasks.length}</h3>
            <p>Completadas</p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-section">
        <div className="progress-header">
          <span>Progreso semanal</span>
          <span>{progress}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {/* Urgent Tasks Section */}
      {prontoTasks.length > 0 && (
        <div className="tasks-section">
          <div className="section-header urgent">
            <h3>VENCEN PRONTO</h3>
            <Link to="/materias">Ver todas</Link>
          </div>
          <div className="tasks-list">
            {prontoTasks.map(task => (
              <div key={task.id} className="task-item">
                <div className="task-radio">
                  <input
                    type="checkbox"
                    id={`home-task-${task.id}`}
                    checked={task.status === 'completed'}
                    onChange={() => onToggleTask(task.id)}
                  />
                  <label htmlFor={`home-task-${task.id}`}></label>
                </div>
                <div className="task-content">
                  <h4>{task.title}</h4>
                  <div className="task-meta">
                    <div className="task-subjects">
                      {task.subjects.map((subject, idx) => (
                        <span key={idx} className="subject-badge">
                          {subject}
                        </span>
                      ))}
                    </div>
                    <span className={`task-date ${getDateClass(task.dueDate)}`}>
                      {getDatePrefix(task.dueDate)}{formatDueDate(task.dueDate)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Soon Tasks Section */}
      {laterTasks.length > 0 && (
        <div className="tasks-section">
          <div className="section-header">
            <h3>PRÓXIMOS</h3>
          </div>
          <div className="tasks-list">
            {laterTasks.map(task => (
              <div key={task.id} className="task-item">
                <div className="task-radio">
                  <input
                    type="checkbox"
                    id={`home-task-${task.id}`}
                    checked={task.status === 'completed'}
                    onChange={() => onToggleTask(task.id)}
                  />
                  <label htmlFor={`home-task-${task.id}`}></label>
                </div>
                <div className="task-content">
                  <h4>{task.title}</h4>
                  <div className="task-meta">
                    <div className="task-subjects">
                      {task.subjects.map((subject, idx) => (
                        <span key={idx} className="subject-badge">
                          {subject}
                        </span>
                      ))}
                    </div>
                    <span className={`task-date ${getDateClass(task.dueDate)}`}>
                      {getDatePrefix(task.dueDate)}{formatDueDate(task.dueDate)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Home