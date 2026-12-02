const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('taskList');
const empty = document.getElementById('empty');
const count = document.getElementById('count');
const errorEl = document.getElementById('error');

async function api(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Request failed');
  }
  return res.status === 204 ? null : res.json();
}

function render(tasks) {
  list.innerHTML = '';
  tasks.forEach((task) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => toggleTask(task));

    const span = document.createElement('span');
    span.textContent = task.title;

    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.textContent = 'Delete';
    del.addEventListener('click', () => deleteTask(task.id));

    li.append(checkbox, span, del);
    list.appendChild(li);
  });
  empty.style.display = tasks.length ? 'none' : 'block';
  const remaining = tasks.filter((t) => !t.done).length;
  count.textContent = tasks.length ? `${remaining} of ${tasks.length} tasks left` : '';
}

async function loadTasks() {
  try {
    render(await api('/api/tasks'));
  } catch (e) {
    errorEl.textContent = e.message;
  }
}

async function addTask() {
  errorEl.textContent = '';
  try {
    await api('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: input.value })
    });
    input.value = '';
    input.focus();
    await loadTasks();
  } catch (e) {
    errorEl.textContent = e.message;
  }
}

async function toggleTask(task) {
  try {
    await api(`/api/tasks/${task.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !task.done })
    });
    await loadTasks();
  } catch (e) {
    errorEl.textContent = e.message;
  }
}

async function deleteTask(id) {
  try {
    await api(`/api/tasks/${id}`, { method: 'DELETE' });
    await loadTasks();
  } catch (e) {
    errorEl.textContent = e.message;
  }
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', (e) => { if (e.key === 'Enter') addTask(); });
loadTasks();
