import { Link } from 'react-router-dom'
import './Sidebar.css'

function Sidebar({ materials, userSettings }) {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <h1>NESS<span>TASK</span></h1>
      </div>

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        <div className="nav-section">
          <h3 className="nav-section-title">GENERAL</h3>
          <Link to="/" className="nav-link">
            Inicio
          </Link>
        </div>

        {/* Materials Menu */}
        <div className="nav-section">
          <h3 className="nav-section-title">MATERIAS</h3>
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
        </div>
      </nav>

      {/* User Profile Section */}
      <div className="sidebar-user">
        <div className="user-avatar">{userSettings?.userCode || 'CD'}</div>
        <div className="user-info">
          <p className="user-name">{userSettings?.name || 'Camila Diaz'}</p>
          <p className="user-university">{userSettings?.university || 'IBERO'}</p>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
