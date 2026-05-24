import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'
import './Layout.css'

function Layout({ children, userSettings, materials }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)

  return (
    <div className="layout">
      {/* Desktop Sidebar */}
      <div className="desktop-sidebar">
        <Sidebar materials={materials} />
      </div>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}

      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <button className="close-btn" onClick={toggleSidebar}>
          <X size={24} />
        </button>
        <Sidebar materials={materials} />
      </div>

      {/* Main Content */}
      <div className="main-container">
        {/* Header Mobile */}
        <div className="header-mobile">
          <button className="menu-btn" onClick={toggleSidebar}>
            <Menu size={24} />
          </button>
          <div className="header-title">
            <h1>NESSTASK</h1>
          </div>
          <div className="header-user">
            <Link to="/perfil" className="user-avatar">
              {userSettings.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
            </Link>
          </div>
        </div>

        {/* Children content */}
        <main className="main-content">
          {children}
        </main>
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentPath={location.pathname} />
    </div>
  )
}

export default Layout
