import TaskCard from './TaskCard'

export default function TaskColumn({ title, status, tasks, onUpdate, onDelete }) {
  const columnTasks = tasks.filter(task => task.status === status)
  const getHeaderClass = () => status === 'Todo' ? 'bg-secondary' : status === 'InProgress' ? 'bg-info' : 'bg-success'

  return (
    <div className="col-md-4 mb-3">
      <div className="card h-100">
        <div className={`card-header text-white ${getHeaderClass()}`}>
          <h6 className="mb-0">{title} <span className="badge bg-light text-dark ms-2">{columnTasks.length}</span></h6>
        </div>
        <div className="card-body" style={{ minHeight: '200px' }}>
          {columnTasks.length === 0 ? (
            <p className="text-muted small text-center">Нет задач</p>
          ) : (
            columnTasks.map(task => <TaskCard key={task.id} task={task} onUpdate={onUpdate} onDelete={onDelete} />)
          )}
        </div>
      </div>
    </div>
  )
}