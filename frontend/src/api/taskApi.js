const API_URL = '/api/tasks'
const STORAGE_KEY = 'taskmanager_tasks'

// Проверяем, доступен ли backend
const isBackendAvailable = async () => {
  try {
    const response = await fetch(API_URL, { method: 'GET' })
    return response.ok
  } catch {
    return false
  }
}

export const taskApi = {
  getAll: async () => {
    const useBackend = await isBackendAvailable()
    
    if (useBackend) {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Failed to fetch tasks')
      return await response.json()
    } else {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : []
    }
  },
  
  create: async (task) => {
    const useBackend = await isBackendAvailable()
    
    if (useBackend) {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
      })
      if (!response.ok) throw new Error('Failed to create task')
      return await response.json()
    } else {
      const tasks = await taskApi.getAll()
      const newTask = {
        id: Date.now(),
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        status: 'Todo',
        deadline: task.deadline || null,
        createdAt: new Date().toISOString()
      }
      tasks.push(newTask)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
      return newTask
    }
  },
  
  update: async (id, updatedTask) => {
    const useBackend = await isBackendAvailable()
    
    if (useBackend) {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTask)
      })
      if (!response.ok) throw new Error('Failed to update task')
      return await response.json()
    } else {
      const tasks = await taskApi.getAll()
      const index = tasks.findIndex(t => t.id === id)
      if (index !== -1) {
        tasks[index] = { ...tasks[index], ...updatedTask }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
        return tasks[index]
      }
      return null
    }
  },
  
  delete: async (id) => {
    const useBackend = await isBackendAvailable()
    
    if (useBackend) {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Failed to delete task')
    } else {
      const tasks = await taskApi.getAll()
      const filtered = tasks.filter(t => t.id !== id)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
    }
  }
}