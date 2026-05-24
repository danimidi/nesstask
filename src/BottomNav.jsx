import { Link, useLocation } from 'react-router-dom'
import { Home, BookOpen, User } from 'lucide-react'
import './BottomNav.css'

function BottomNav({ currentPath }) {
  return (
    <nav className="bottom-nav">
      <Link 
        to="/" 
        className={`nav-item ${currentPath === '/' ? 'active' : ''}`}
      >
        <Home size={24} />
      </Link>
      <Link 
        to="/materias" 
        className={`nav-item ${currentPath === '/materias' ? 'active' : ''}`}
      >
        <BookOpen size={24} />
      </Link>
      <Link 
        to="/perfil" 
        className={`nav-item ${currentPath === '/perfil' ? 'active' : ''}`}
      >
        <User size={24} />
      </Link>
    </nav>
  )
}

export default BottomNav
