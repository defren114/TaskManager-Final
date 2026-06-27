import { useState, useEffect } from 'react'
import { taskApi } from './api/taskApi'
import AddTaskForm from './components/AddTaskForm'
import TaskColumn from './components/TaskColumn'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState({ status: '', priority: '' })

  const loadTasks = async () => {
    try {
      setLoading(true)
      const data = await taskApi.getAll()
      setTasks(data)
    } catch (error) {
      console.error('Ошибка загрузки задач:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  const handleAddTask = async (formData) => {
    try {
      await taskApi.create(formData)
      loadTasks()
    } catch (error) {
      console.error('Ошибка создания задачи:', error)
    }
  }

  const handleUpdateTask = async (id, updatedTask) => {
    try {
      await taskApi.update(id, updatedTask)
      loadTasks()
    } catch (error) {
      console.error('Ошибка обновления задачи:', error)
    }
  }

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Удалить задачу?')) return
    try {
      await taskApi.delete(id)
      loadTasks()
    } catch (error) {
      console.error('Ошибка удаления задачи:', error)
    }
  }

  const filteredTasks = tasks.filter(task => {
    const statusMatch = !filter.status || task.status === filter.status
    const priorityMatch = !filter.priority || task.priority === filter.priority
    return statusMatch && priorityMatch
  })

  return (
    <div>
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">Учебные задачи</h1>
          <p className="app-subtitle">Управление задачами с визуальным отслеживанием статуса</p>
        </div>
      </header>

      <div className="container">
        <div className="form-card">
          <AddTaskForm onAdd={handleAddTask} />
        </div>

        <div className="filter-bar">
          <span className="filter-label">Фильтр:</span>
          <select
            className="form-select filter-select"
            value={filter.status}
            onChange={(e) => setFilter({ ...filter, status: e.target.value })}
          >
            <option value="">Все статусы</option>
            <option value="Todo">К выполнению</option>
            <option value="InProgress">В работе</option>
            <option value="Done">Сдано</option>
          </select>

          <select
            className="form-select filter-select"
            value={filter.priority}
            onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
          >
            <option value="">Все приоритеты</option>
            <option value="Low">Низкий</option>
            <option value="Medium">Средний</option>
            <option value="High">Высокий</option>
          </select>

          <button className="btn-reset" onClick={() => setFilter({ status: '', priority: '' })}>
            Сбросить
          </button>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
          </div>
        ) : (
          <div className="row g-3">
            <div className="col-md-4">
              <TaskColumn title="К выполнению" status="Todo" tasks={filteredTasks} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} />
            </div>
            <div className="col-md-4">
              <TaskColumn title="В работе" status="InProgress" tasks={filteredTasks} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} />
            </div>
            <div className="col-md-4">
              <TaskColumn title="Сдано" status="Done" tasks={filteredTasks} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App