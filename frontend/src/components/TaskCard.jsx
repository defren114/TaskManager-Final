import { formatDate } from '../utils/formatDate'

export default function TaskCard({ task, onUpdate, onDelete }) {
  const getPriorityClass = (p) => p === 'Low' ? 'bg-success' : p === 'Medium' ? 'bg-warning text-dark' : 'bg-danger'
  const handleStatusChange = (newStatus) => onUpdate(task.id, { ...task, status: newStatus })

  return (
    <div className="card mb-2">
      <div className="card-body p-2">
        <div className="d-flex justify-content-between align-items-start mb-1">
          <h6 className="card-title mb-0">{task.title}</h6>
          <span className={`badge ${getPriorityClass(task.priority)}`}>{task.priority}</span>
        </div>
        {task.description && <p className="card-text small text-muted mb-1">{task.description}</p>}
        {task.deadline && <small className={`text-${new Date(task.deadline) < new Date() && task.status !== 'Done' ? 'danger' : 'secondary'}`}>📅 {formatDate(task.deadline)}</small>}
        <div className="mt-2 d-flex justify-content-between align-items-center">
          <select className="form-select form-select-sm" style={{ width: 'auto' }} value={task.status} onChange={(e) => handleStatusChange(e.target.value)}>
            <option value="Todo">К выполнению</option>
            <option value="InProgress">В работе</option>
            <option value="Done">Сдано</option>
          </select>
          <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(task.id)}>✕</button>
        </div>
      </div>
    </div>
  )
}