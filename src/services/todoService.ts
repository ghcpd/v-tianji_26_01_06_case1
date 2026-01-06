import { useTodoStore } from '../store/zustandStore'

export const fetchTodos = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos')
    const todos = await response.json()
    useTodoStore.getState().setTodos(todos.slice(0, 10))
  } catch (error) {
    console.error('Error fetching todos:', error)
  }
}
