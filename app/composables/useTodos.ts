import { ref, watch } from 'vue'

export const useTodos = () => {
  const todos = ref<Array<{ id: number; text: string; done: boolean }>>([])

  // Load from localStorage
  if (process.client) {
    const saved = localStorage.getItem('todos')
    if (saved) {
      todos.value = JSON.parse(saved)
    }
  }

  // Save automatically on every change
  watch(todos, () => {
    if (process.client) {
      localStorage.setItem('todos', JSON.stringify(todos.value))
    }
  }, { deep: true })

  const addTodo = (text: string) => {
    todos.value.push({
      id: Date.now(),
      text,
      done: false
    })
  }

  const removeTodo = (id: number) => {
    todos.value = todos.value.filter(t => t.id !== id)
  }

  const toggleTodo = (id: number) => {
    const t = todos.value.find(t => t.id === id)
    if (t) t.done = !t.done
  }

  return { todos, addTodo, removeTodo, toggleTodo }
}
