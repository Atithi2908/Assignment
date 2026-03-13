import { useState, useEffect } from 'react'
import { taskAPI } from '../api'
import TaskList from './TaskList'
import CreateTask from './CreateTask'
import EditModal from './EditModal'

function Dashboard({ user, onLogout }) {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    setLoading(true)
    try {
      const res = await taskAPI.getAll()
      setTasks(res.data.data || [])
    } catch (error) {
      showMessage('Error fetching tasks', 'error')
    } finally {
      setLoading(false)
    }
  }

  const showMessage = (msg, type) => {
    setMessage(msg)
    setMessageType(type)
    setTimeout(() => setMessage(''), 4000)
  }

  const handleCreateTask = async (taskData) => {
    try {
      await taskAPI.create(
        taskData.title,
        taskData.description,
        taskData.priority
      )
      showMessage('Task created successfully', 'success')
      fetchTasks()
    } catch (error) {
      showMessage(error.response?.data?.message || 'Failed to create task', 'error')
    }
  }

  const handleEditTask = async (id) => {
    try {
      const res = await taskAPI.getById(id)
      setEditingTask(res.data.data)
      setShowEditModal(true)
    } catch (error) {
      showMessage('Error loading task', 'error')
    }
  }

  const handleUpdateTask = async (taskData) => {
    try {
      await taskAPI.update(editingTask.id, taskData)
      showMessage('Task updated successfully', 'success')
      setShowEditModal(false)
      setEditingTask(null)
      fetchTasks()
    } catch (error) {
      showMessage(error.response?.data?.message || 'Failed to update task', 'error')
    }
  }

  const handleDeleteTask = async (id) => {
    if (!confirm('Are you sure?')) return

    try {
      await taskAPI.delete(id)
      showMessage('Task deleted successfully', 'success')
      fetchTasks()
    } catch (error) {
      showMessage(error.response?.data?.message || 'Failed to delete task', 'error')
    }
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Secure Task Manager</h1>
          <div className="user-section">
            <span className="user-name">Welcome, {user.name}</span>
            <button onClick={onLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        {message && <div className={`message ${messageType}`}>{message}</div>}

        <div className="dashboard-grid">
          <div className="create-section">
            <h2>Create New Task</h2>
            <CreateTask onCreateTask={handleCreateTask} />
          </div>

          <div className="tasks-section">
            <h2>Your Tasks</h2>
            {loading ? (
              <div className="loading">Loading tasks...</div>
            ) : (
              <TaskList
                tasks={tasks}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
              />
            )}
          </div>
        </div>
      </div>

      {showEditModal && editingTask && (
        <EditModal
          task={editingTask}
          onUpdate={handleUpdateTask}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </div>
  )
}

export default Dashboard
