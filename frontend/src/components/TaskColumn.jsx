function TaskColumn({ title, status, tasks, onUpdate, onDelete }) {
  const columnTasks = tasks.filter(task => task.status === status)

  return (
    <div className="task-column">
      <div className="task-column-header">
        <h3 className="task-column-title">
          {title}
          <span className="task-count">{columnTasks.length}</span>
        </h3>
      </div>

      {columnTasks.length === 0 ? (
        <p className="text-center text-muted py-4">Нет задач</p>
      ) : (
        columnTasks.map(task => (
          <div key={task.id} className="task-card">
            <div className="task-card-title">{task.title}</div>
            {task.description && <div className="task-card-desc">{task.description}</div>}
            <div className="task-meta">
              <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>
                {task.priority === 'Low' ? 'Низкий' : task.priority === 'Medium' ? 'Средний' : 'Высокий'}
              </span>
              <select
                className="status-select"
                value={task.status}
                onChange={(e) => onUpdate(task.id, { ...task, status: e.target.value })}
              >
                <option value="Todo">К выполнению</option>
                <option value="InProgress">В работе</option>
                <option value="Done">Сдано</option>
              </select>
              <button className="delete-btn" onClick={() => onDelete(task.id)}>×</button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default TaskColumn