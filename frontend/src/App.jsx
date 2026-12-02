import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

const API_URL = 'http://localhost:5000/api/todos'

function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const { data } = await axios.get(API_URL)
        setTodos(data)
      } catch (requestError) {
        setError(requestError.response?.data?.message || 'Could not load tasks. Check that the backend is running.')
      } finally {
        setLoading(false)
      }
    }

    fetchTodos()
  }, [])

  const submitTodo = async (event) => {
    event.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      setError('Please enter a task title.')
      return
    }

    try {
      if (editingId) {
        const { data } = await axios.put(`${API_URL}/${editingId}`, { title: trimmedTitle })
        setTodos((currentTodos) => currentTodos.map((todo) => (
          todo._id === editingId ? data : todo
        )))
        setEditingId(null)
      } else {
        const { data } = await axios.post(API_URL, { title: trimmedTitle })
        setTodos((currentTodos) => [data, ...currentTodos])
      }
      setTitle('')
      setError('')
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not save the task.')
    }
  }

  const toggleTodo = async (todo) => {
    try {
      const { data } = await axios.put(`${API_URL}/${todo._id}`, {
        completed: !todo.completed,
      })
      setTodos((currentTodos) => currentTodos.map((item) => (
        item._id === todo._id ? data : item
      )))
      setError('')
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not update the task.')
    }
  }

  const editTodo = (todo) => {
    setTitle(todo.title)
    setEditingId(todo._id)
    setError('')
  }

  const cancelEdit = () => {
    setTitle('')
    setEditingId(null)
    setError('')
  }

  const deleteTodo = async (todoId) => {
    try {
      await axios.delete(`${API_URL}/${todoId}`)
      setTodos((currentTodos) => currentTodos.filter((todo) => todo._id !== todoId))
      if (editingId === todoId) cancelEdit()
      setError('')
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not delete the task.')
    }
  }

  const remainingCount = todos.filter((todo) => !todo.completed).length

  return (
    <main className="app">
      <section className="todo-card" aria-labelledby="page-title">
        <header className="todo-header">
          <div>
            <p className="eyebrow">Your day, organized</p>
            <h1 id="page-title">To-Do List</h1>
          </div>
          <div className="task-count" aria-live="polite">
            <strong>{todos.length}</strong>
            <span>{todos.length === 1 ? 'task' : 'tasks'}</span>
            <small>{remainingCount} remaining</small>
          </div>
        </header>

        <TodoForm
          title={title}
          editing={Boolean(editingId)}
          onTitleChange={setTitle}
          onSubmit={submitTodo}
          onCancel={cancelEdit}
        />

        {error && <p className="error-message" role="alert">{error}</p>}

        <TodoList
          todos={todos}
          loading={loading}
          onToggle={toggleTodo}
          onEdit={editTodo}
          onDelete={deleteTodo}
        />
      </section>
    </main>
  )
}

export default App
