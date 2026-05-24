import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Edit2 } from 'lucide-react'
import './Perfil.css'

function Perfil({ userSettings, setUserSettings }) {
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(userSettings)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setUserSettings(formData)
    setIsEditing(false)
  }

  return (
    <div className="perfil">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={24} />
        </button>
        <h2>Mi Perfil</h2>
        <button 
          className="edit-btn"
          onClick={() => setIsEditing(!isEditing)}
        >
          <Edit2 size={20} />
        </button>
      </div>

      <div className="perfil-content">
        <div className="profile-avatar-section">
          <div className="profile-avatar">{userSettings.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}</div>
        </div>

        {isEditing ? (
          <form onSubmit={handleSubmit} className="profile-form">
            <div className="form-group">
              <label htmlFor="name">Nombre</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="university">Universidad</label>
              <input
                type="text"
                id="university"
                name="university"
                value={formData.university}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="career">Carrera</label>
              <input
                type="text"
                id="career"
                name="career"
                value={formData.career}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="btn-cancel" 
                onClick={() => setIsEditing(false)}
              >
                Cancelar
              </button>
              <button type="submit" className="btn-submit">
                Guardar
              </button>
            </div>
          </form>
        ) : (
          <div className="profile-info">
            <div className="info-item">
              <label>Nombre</label>
              <p>{userSettings.name}</p>
            </div>

            <div className="info-item">
              <label>Email</label>
              <p>{userSettings.email}</p>
            </div>

            <div className="info-item">
              <label>Universidad</label>
              <p>{userSettings.university}</p>
            </div>

            <div className="info-item">
              <label>Carrera</label>
              <p>{userSettings.career}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Perfil
