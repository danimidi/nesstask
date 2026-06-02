import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Edit2, Upload, Trash2 } from 'lucide-react'
import './Perfil.css'

function Perfil({ userSettings, setUserSettings }) {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(userSettings)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => {
      const dataUrl = event.target.result
      setFormData(prev => ({ ...prev, avatar: dataUrl }))
    }
    reader.readAsDataURL(file)
  }

  const handleRemoveAvatar = () => {
    setFormData(prev => ({ ...prev, avatar: '' }))
    if (fileInputRef.current) fileInputRef.current.value = ''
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
          {(isEditing ? formData.avatar : userSettings.avatar) ? (
            <img src={isEditing ? formData.avatar : userSettings.avatar} alt="Avatar" className="profile-avatar-img" />
          ) : (
            <div className="profile-avatar">{(isEditing ? formData.name : userSettings.name).split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}</div>
          )}
          {isEditing && (
            <div className="avatar-actions">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="avatar-input"
                id="avatar-upload"
              />
              <label htmlFor="avatar-upload" className="avatar-upload-btn">
                <Upload size={16} />
                {formData.avatar ? 'Cambiar foto' : 'Subir foto'}
              </label>
              {formData.avatar && (
                <button type="button" className="avatar-remove-btn" onClick={handleRemoveAvatar}>
                  <Trash2 size={16} />
                  Eliminar foto
                </button>
              )}
            </div>
          )}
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
