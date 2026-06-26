import { useState, useEffect } from 'react'
import { taskApi } from './api/taskApi'
import AddTaskForm from './components/AddTaskForm'
import TaskColumn from './components/TaskColumn'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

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

  useEffect(() => { loadTasks() }, [])

  const handleAddTask = async (formData) => {
    try {
      await taskApi.create(formData)
      loadTasks()
    } catch (error) { console.error('Ошибка создания:', error) }
  }

  const handleUpdateTask = async (id, updatedTask) => {
    try {
      await taskApi.update(id, updatedTask)
      loadTasks()
    } catch (error) { console.error('Ошибка обновления:', error) }
  }

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Удалить задачу?')) return
    try {
      await taskApi.delete(id)
      loadTasks()
    } catch (error) { console.error('Ошибка удаления:', error) }
  }

  return (
    <div className="container py-4">
      <header className="mb-4">
        <h1 className="h3">Учебные задачи</h1>
        <p className="text-muted">Управление задачами с визуальным отслеживанием статуса</p>
      </header>
      <AddTaskForm onAdd={handleAddTask} />
      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
      ) : (
        <div className="row">
          <TaskColumn title="К выполнению" status="Todo" tasks={tasks} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} />
          <TaskColumn title="В работе" status="InProgress" tasks={tasks} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} />
          <TaskColumn title="Сдано" status="Done" tasks={tasks} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} />
        </div>
      )}
    </div>
  )
}

export default App