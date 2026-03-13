import { useState } from 'react'

function CreateTask({ onCreateTask }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  const showMessage = (msg, type) => {
    setMessage(msg)
    setMessageType(type)
    setTimeout(() => setMessage(''), 4000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim()) {
      showMessage('Task title is required', 'error')
      return
    }

    setLoading(true)
    try {
      await onCreateTask({ title: title.trim(), description: description.trim(), priority })
      setTitle('')
      setDescription('')
      setPriority('medium')
      showMessage('Task created successfully', 'success')
    } catch (error) {
      showMessage(error.message || 'Failed to create task', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="create-form">
      {message && <div className={`message ${messageType}`}>{message}</div>}

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength="100"
      />

      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength="500"
        rows="4"
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="low">Low Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="high">High Priority</option>
      </select>

      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Task'}
      </button>
    </form>
  )
}

export default CreateTask
