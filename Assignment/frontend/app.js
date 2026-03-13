const API_BASE_URL = 'http://localhost:5000/api';

let currentUser = null;
let currentEditTaskId = null;

// Initialize
window.onload = () => {
  initializeApp();
};

function initializeApp() {
  const token = localStorage.getItem('token');
  if (token) {
    currentUser = JSON.parse(localStorage.getItem('user'));
    showDashboard();
    fetchTasks();
  } else {
    showAuthForm('login');
  }
}

// Auth Form Toggle
function toggleForm() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  
  loginForm.style.display = loginForm.style.display === 'none' ? 'block' : 'none';
  registerForm.style.display = registerForm.style.display === 'none' ? 'block' : 'none';
}

function showAuthForm(type) {
  document.getElementById('authSection').style.display = 'block';
  document.getElementById('dashboardSection').style.display = 'none';
  
  if (type === 'login') {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
  } else {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
  }
}

function showDashboard() {
  document.getElementById('authSection').style.display = 'none';
  document.getElementById('dashboardSection').style.display = 'block';
  document.getElementById('userName').textContent = currentUser.name;
}

// Register
async function register() {
  const name = document.getElementById('registerName').value.trim();
  const email = document.getElementById('registerEmail').value.trim();
  const password = document.getElementById('registerPassword').value;

  if (!name || !email || !password) {
    showAuthMessage('Please fill all fields', 'error');
    return;
  }

  try {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data));
      currentUser = data.data;
      showDashboard();
      fetchTasks();
    } else {
      showAuthMessage(data.message || 'Registration failed', 'error');
    }
  } catch (error) {
    showAuthMessage('Network error: ' + error.message, 'error');
  }
}

// Login
async function login() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    showAuthMessage('Please enter email and password', 'error');
    return;
  }

  try {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data));
      currentUser = data.data;
      showDashboard();
      fetchTasks();
    } else {
      showAuthMessage(data.message || 'Login failed', 'error');
    }
  } catch (error) {
    showAuthMessage('Network error: ' + error.message, 'error');
  }
}

// Logout
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  currentUser = null;
  showAuthForm('login');
  clearForms();
}

// Create Task
async function createTask() {
  const title = document.getElementById('taskTitle').value.trim();
  const description = document.getElementById('taskDesc').value.trim();
  const priority = document.getElementById('taskPriority').value;

  if (!title) {
    showCreateMessage('Task title is required', 'error');
    return;
  }

  try {
    const res = await fetch(`${API_BASE_URL}/tasks/v1/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ title, description, priority }),
    });

    const data = await res.json();

    if (data.success) {
      showCreateMessage('Task created successfully', 'success');
      document.getElementById('taskTitle').value = '';
      document.getElementById('taskDesc').value = '';
      document.getElementById('taskPriority').value = 'medium';
      fetchTasks();
    } else {
      showCreateMessage(data.message || 'Failed to create task', 'error');
    }
  } catch (error) {
    showCreateMessage('Error: ' + error.message, 'error');
  }
}

// Fetch Tasks
async function fetchTasks() {
  try {
    const res = await fetch(`${API_BASE_URL}/tasks/v1/tasks`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
    });

    const data = await res.json();

    if (data.success) {
      renderTasks(data.data);
    } else {
      renderTasks([]);
    }
  } catch (error) {
    console.error('Error fetching tasks:', error);
  }
}

// Render Tasks
function renderTasks(tasks) {
  const tasksList = document.getElementById('tasksList');

  if (tasks.length === 0) {
    tasksList.innerHTML = '<div class="empty-state">No tasks yet. Create one to get started!</div>';
    return;
  }

  tasksList.innerHTML = tasks.map(task => `
    <div class="task-item ${task.status === 'completed' ? 'completed' : ''}">
      <div class="task-info">
        <div class="task-title">${escapeHtml(task.title)}</div>
        ${task.description ? `<div class="task-desc">${escapeHtml(task.description)}</div>` : ''}
        <div class="task-meta">
          <span class="task-status ${task.status}">${task.status}</span>
          <span class="task-priority ${task.priority}">${task.priority}</span>
        </div>
      </div>
      <div class="task-actions">
        <button onclick="editTask('${task._id}')">Edit</button>
        <button onclick="deleteTask('${task._id}')" class="delete">Delete</button>
      </div>
    </div>
  `).join('');
}

// Edit Task
async function editTask(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/tasks/v1/tasks/${id}`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
    });

    const data = await res.json();

    if (data.success) {
      currentEditTaskId = id;
      document.getElementById('editTaskTitle').value = data.data.title;
      document.getElementById('editTaskDesc').value = data.data.description || '';
      document.getElementById('editTaskStatus').value = data.data.status;
      document.getElementById('editTaskPriority').value = data.data.priority;
      document.getElementById('editModal').style.display = 'flex';
    }
  } catch (error) {
    alert('Error loading task: ' + error.message);
  }
}

// Update Task
async function updateTask() {
  const title = document.getElementById('editTaskTitle').value.trim();
  const description = document.getElementById('editTaskDesc').value.trim();
  const status = document.getElementById('editTaskStatus').value;
  const priority = document.getElementById('editTaskPriority').value;

  if (!title) {
    showEditMessage('Title is required', 'error');
    return;
  }

  try {
    const res = await fetch(`${API_BASE_URL}/tasks/v1/tasks/${currentEditTaskId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ title, description, status, priority }),
    });

    const data = await res.json();

    if (data.success) {
      showEditMessage('Task updated successfully', 'success');
      setTimeout(() => {
        closeEditModal();
        fetchTasks();
      }, 1000);
    } else {
      showEditMessage(data.message || 'Update failed', 'error');
    }
  } catch (error) {
    showEditMessage('Error: ' + error.message, 'error');
  }
}

// Delete Task
async function deleteTask(id) {
  if (!confirm('Are you sure?')) return;

  try {
    const res = await fetch(`${API_BASE_URL}/tasks/v1/tasks/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
    });

    const data = await res.json();

    if (data.success) {
      fetchTasks();
    } else {
      alert(data.message || 'Delete failed');
    }
  } catch (error) {
    alert('Error: ' + error.message);
  }
}

function closeEditModal() {
  document.getElementById('editModal').style.display = 'none';
  currentEditTaskId = null;
  clearEditForm();
}

function clearEditForm() {
  document.getElementById('editTaskTitle').value = '';
  document.getElementById('editTaskDesc').value = '';
  document.getElementById('editTaskStatus').value = 'pending';
  document.getElementById('editTaskPriority').value = 'medium';
  document.getElementById('editMessage').innerHTML = '';
}

function clearForms() {
  document.getElementById('loginEmail').value = '';
  document.getElementById('loginPassword').value = '';
  document.getElementById('registerName').value = '';
  document.getElementById('registerEmail').value = '';
  document.getElementById('registerPassword').value = '';
}

function showAuthMessage(msg, type) {
  const el = document.getElementById('authMessage');
  el.className = `message ${type}`;
  el.textContent = msg;
  setTimeout(() => { el.className = 'message'; }, 4000);
}

function showCreateMessage(msg, type) {
  const el = document.getElementById('createMessage');
  el.className = `message ${type}`;
  el.textContent = msg;
  setTimeout(() => { el.className = 'message'; }, 4000);
}

function showEditMessage(msg, type) {
  const el = document.getElementById('editMessage');
  el.className = `message ${type}`;
  el.textContent = msg;
}

function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return text.replace(/[&<>"']/g, m => map[m]);
}

// Close modal on outside click
window.onclick = (e) => {
  const modal = document.getElementById('editModal');
  if (e.target == modal) {
    closeEditModal();
  }
};
