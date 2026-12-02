function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  return (
    <li className="todo-item">
      <button
        type="button"
        className={`todo-check${todo.completed ? ' completed' : ''}`}
        onClick={() => onToggle(todo)}
        aria-label={todo.completed ? `Mark ${todo.title} incomplete` : `Complete ${todo.title}`}
        aria-pressed={todo.completed}
      >
        {todo.completed ? '✓' : ''}
      </button>
      <button
        type="button"
        className={`todo-title${todo.completed ? ' completed' : ''}`}
        onClick={() => onToggle(todo)}
      >
        {todo.title}
      </button>
      <div className="todo-actions">
        <button className="edit-button" type="button" onClick={() => onEdit(todo)}>
          Edit
        </button>
        <button className="delete-button" type="button" onClick={() => onDelete(todo._id)}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
