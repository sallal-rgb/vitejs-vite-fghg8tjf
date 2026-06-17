import { useState, useMemo } from 'react'
import './App.css'

type Category = 'Personal' | 'Work' | 'Study' | 'Health'
type Filter = 'all' | 'active' | 'completed'

interface Task {
  id: string
  text: string
  category: Category
  completed: boolean
}

const categories: Category[] = ['Personal', 'Work', 'Study', 'Health']

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [inputValue, setInputValue] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<Category>('Personal')
  const [filter, setFilter] = useState<Filter>('all')

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filter === 'active') return !task.completed
      if (filter === 'completed') return task.completed
      return true
    })
  }, [tasks, filter])

  const completedCount = useMemo(() => {
    return tasks.filter(t => t.completed).length
  }, [tasks])

  const progress = useMemo(() => {
    if (tasks.length === 0) return 0
    return Math.round((completedCount / tasks.length) * 100)
  }, [tasks.length, completedCount])

  const addTask = () => {
    const trimmed = inputValue.trim()
    if (!trimmed) return
    setTasks([
      ...tasks,
      {
        id: Date.now().toString(),
        text: trimmed,
        category: selectedCategory,
        completed: false,
      },
    ])
    setInputValue('')
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const clearCompleted = () => {
    setTasks(tasks.filter(t => !t.completed))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addTask()
  }

  return (
    <div className="container">
      <header>
        <h1 className="logo">TaskFlow</h1>
        <p className="subtitle">Stay organized, get things done</p>
      </header>

      <div className="progress-section">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="progress-text">{progress}% Complete</span>
      </div>

      <form className="input-section" onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
          className="task-input"
        />
        <div className="input-row">
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value as Category)}
            className="category-select"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <button type="submit" className="add-btn">
            Add Task
          </button>
        </div>
      </form>

      <div className="filters">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({tasks.length})
        </button>
        <button
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active ({tasks.length - completedCount})
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed ({completedCount})
        </button>
      </div>

      <div className="tasks-list">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            {tasks.length === 0
              ? 'No tasks yet. Add one above!'
              : `No ${filter} tasks`}
          </div>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
              <label className="checkbox-wrapper">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <span className="checkmark" />
              </label>
              <div className="task-content">
                <span className="task-text">{task.text}</span>
                <span className={`category-tag ${task.category.toLowerCase()}`}>
                  {task.category}
                </span>
              </div>
              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
                aria-label="Delete task"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>

      {completedCount > 0 && (
        <button className="clear-btn" onClick={clearCompleted}>
          Clear Completed ({completedCount})
        </button>
      )}

      <footer className="footer">
        TaskFlow · Built by Sallal Hussain
      </footer>
    </div>
  )
}

export default App
