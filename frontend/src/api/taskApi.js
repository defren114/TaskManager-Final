const API_URL = '/api/tasks'

export const taskApi = {
  getAll: async () => {
    const res = await fetch(API_URL)
    return res.json()
  },
  create: async (task) => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task)
    })
    return res.json()
  },
  update: async (id, task) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task)
    })
    return res.json()
  },
  delete: async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
  }
}