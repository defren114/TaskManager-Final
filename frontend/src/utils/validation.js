export const validateTask = (task) => {
  const errors = {}
  if (!task.title || task.title.trim() === '') {
    errors.title = 'Название задачи обязательно'
  }
  if (task.deadline && new Date(task.deadline) < new Date()) {
    errors.deadline = 'Дедлайн не может быть в прошлом'
  }
  return errors
}