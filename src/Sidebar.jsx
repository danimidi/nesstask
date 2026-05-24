import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import './Sidebar.css'

function Sidebar({ materials }) {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <h1><span>NESS</span>TASK</h1>
      </div>

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        <Link to="/" className="nav-link">
          Inicio
        </Link>

        <Link to="/materias" className="nav-link">
          Mis Materias
        </Link>

        <div className="materials-list">
          {materials && materials.filter(m => !m.archived).map(mat => (
            <Link 
              key={mat.id} 
              to={`/materia/${mat.id}`}
              className="material-link"
              style={{
                '--material-color': mat.color || '#7F5AF0'
              }}
            >
              <span className="material-dot"></span>
              {mat.name}
            </Link>
          ))}
        </div>
      </nav>

      {/* Quick Actions */}
      <div className="sidebar-footer">
        <Link to="/nueva-tarea" className="sidebar-footer-link">
          <Plus size={18} />
          Nueva Tarea
        </Link>
      </div>
    </aside>
  )
}

export default Sidebar
