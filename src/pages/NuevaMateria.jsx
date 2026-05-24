import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import './NuevaMateria.css'

function NuevaMateria({ setMaterials }) {
  const navigate = useNavigate()
  const [name, setName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim()) {
      const newMaterial = {
        id: Date.now(),
        name: name,
        pending: 0,
        color: '#7F5AF0'
      }
      setMaterials(prev => [...prev, newMaterial])
      navigate('/materias')
    }
  }

  return (
    <div className="nueva-materia">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={24} />
        </button>
        <h2>Nueva Materia</h2>
        <div style={{ width: 24 }}></div>
      </div>

      <form onSubmit={handleSubmit} className="materia-form">
        <div className="form-group">
          <label htmlFor="name">Nombre de la materia</label>
          <input
            type="text"
            id="name"
            placeholder="Diseño Web"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={() => navigate(-1)}>
            Cancelar
          </button>
          <button type="submit" className="btn-submit">
            Guardar
          </button>
        </div>
      </form>
    </div>
  )
}

export default NuevaMateria
