import { useEffect } from 'react'
import styled from 'styled-components'
import { useTodoStore } from '../store/zustandStore'
import { fetchTodos } from '../services/todoService'

const Container = styled.div`
  padding: 20px;
`

const Title = styled.h2`
  margin-bottom: 20px;
  color: #333;
`

const TodoItem = styled.div<{ completed: boolean }>`
  padding: 12px;
  margin-bottom: 8px;
  background-color: ${props => props.completed ? '#e8f5e9' : '#fff3e0'};
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${props => props.completed ? '#c8e6c9' : '#ffe0b2'};
  }
`

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
`

const TodoText = styled.span<{ completed: boolean }>`
  flex: 1;
  text-decoration: ${props => props.completed ? 'line-through' : 'none'};
  color: ${props => props.completed ? '#666' : '#333'};
`

const TodoList = () => {
  const todos = useTodoStore((state) => state.todos)
  const toggleTodo = useTodoStore((state) => state.toggleTodo)

  useEffect(() => {
    fetchTodos()
  }, [])

  return (
    <Container>
      <Title>Todos</Title>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          completed={todo.completed}
          onClick={() => toggleTodo(todo.id)}
        >
          <Checkbox
            type="checkbox"
            checked={todo.completed}
            onChange={() => {}}
          />
          <TodoText completed={todo.completed}>{todo.title}</TodoText>
        </TodoItem>
      ))}
    </Container>
  )
}

export default TodoList
