function TaskList({ tasks, onEdit, onDelete }) {
  if (!tasks || tasks.length === 0) {
    return <div className="empty-state">No tasks yet. Create one to get started!</div>
  }

  return (
    <div className="tasks-list">
      {tasks.map((task) => (
        <div key={task.id} className={`task-item ${task.status === 'completed' ? 'completed' : ''}`}>
          <div className="task-info">
            <div className="task-title">{task.title}</div>
            {task.description && <div className="task-desc">{task.description}</div>}
            <div className="task-meta">
              <span className={`task-status ${task.status}`}>{task.status}</span>
              <span className={`task-priority ${task.priority}`}>{task.priority}</span>
            </div>
          </div>
          <div className="task-actions">
            <button onClick={() => onEdit(task.id)} className="edit-btn">
              Edit
            </button>
            <button onClick={() => onDelete(task.id)} className="delete-btn">
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TaskList
