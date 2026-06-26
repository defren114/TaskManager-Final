import { useState } from 'react'
import { validateTask } from '../utils/validation'

export default function AddTaskForm({ onAdd }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    deadline: null
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateTask(formData)
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    
    const payload = {
      title: formData.title,
      description: formData.description || '',
      priority: formData.priority,
      status: 'Todo',
      deadline: formData.deadline || null
    }
    
    console.log('Отправляю задачу:', payload)
    
    onAdd(payload)
    setFormData({ title: '', description: '', priority: 'Medium', deadline: null })
    setErrors({})
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 p-3 border rounded bg-light">
      <h5 className="mb-3">Добавить задачу</h5>
      
      <div className="mb-2">
        <label className="form-label">Название *</label>
        <input
          type="text"
          name="title"
          className={`form-control ${errors.title ? 'is-invalid' : ''}`}
          value={formData.title}
          onChange={handleChange}
        />
        {errors.title && <div className="invalid-feedback">{errors.title}</div>}
      </div>
      
      <div className="mb-2">
        <label className="form-label">Описание</label>
        <textarea
          name="description"
          className="form-control"
          rows="2"
          value={formData.description}
          onChange={handleChange}
        />
      </div>
      
      <div className="row">
        <div className="col-md-6 mb-2">
          <label className="form-label">Приоритет</label>
          <select
            name="priority"
            className="form-select"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="Low">Низкий</option>
            <option value="Medium">Средний</option>
            <option value="High">Высокий</option>
          </select>
        </div>
        
        <div className="col-md-6 mb-2">
          <label className="form-label">Дедлайн</label>
          <input
            type="date"
            name="deadline"
            className={`form-control ${errors.deadline ? 'is-invalid' : ''}`}
            value={formData.deadline || ''}
            onChange={handleChange}
          />
          {errors.deadline && <div className="invalid-feedback">{errors.deadline}</div>}
        </div>
      </div>
      
      <button type="submit" className="btn btn-primary mt-2">Добавить</button>
    </form>
  )
}