import mongoose from 'mongoose'
import Todo from '../model/Todo.js'

export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 })
    res.json(todos)
  } catch (error) {
    console.error('Failed to fetch todos:', error.message)
    res.status(500).json({ message: 'Failed to fetch todos' })
  }
}

export const createTodo = async (req, res) => {
  const title = req.body?.title
  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ message: 'A non-empty title is required' })
  }

  try {
    const todo = await Todo.create({ title: title.trim() })
    res.status(201).json(todo)
  } catch (error) {
    console.error('Failed to create todo:', error.message)
    res.status(500).json({ message: 'Failed to create todo' })
  }
}

export const updateTodo = async (req, res) => {
  const { id } = req.params
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid todo id' })
  }

  const updates = {}
  const { title, completed } = req.body ?? {}

  if (title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ message: 'Title must not be empty' })
    }
    updates.title = title.trim()
  }

  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ message: 'Completed must be a boolean' })
    }
    updates.completed = completed
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: 'Provide a title or completed value' })
  }

  try {
    const todo = await Todo.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    })

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    res.json(todo)
  } catch (error) {
    console.error('Failed to update todo:', error.message)
    res.status(500).json({ message: 'Failed to update todo' })
  }
}

export const deleteTodo = async (req, res) => {
  const { id } = req.params
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid todo id' })
  }

  try {
    const todo = await Todo.findByIdAndDelete(id)
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    res.json({ message: 'Todo deleted' })
  } catch (error) {
    console.error('Failed to delete todo:', error.message)
    res.status(500).json({ message: 'Failed to delete todo' })
  }
}
