import TodoItem from './TodoItem'

function TodoList({ todos, loading, onToggle, onEdit, onDelete }) {
  if (loading) {
    return <p className="empty-state">Loading your tasks…</p>
  }

  if (todos.length === 0) {
    return <p className="empty-state">No tasks yet. Add one above to get started.</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TodoList
