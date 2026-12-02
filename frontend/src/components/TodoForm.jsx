function TodoForm({
  title,
  editing,
  onTitleChange,
  onSubmit,
  onCancel,
}) {
  return (
    <form className="todo-form" onSubmit={onSubmit}>
      <label className="visually-hidden" htmlFor="todo-title">Task title</label>
      <input
        id="todo-title"
        value={title}
        onChange={(event) => onTitleChange(event.target.value)}
        placeholder="What needs to get done?"
        maxLength={200}
      />
      <button className="primary-button" type="submit">
        {editing ? 'Update' : 'Add Task'}
      </button>
      {editing && (
        <button className="secondary-button" type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  )
}

export default TodoForm
