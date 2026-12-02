const list = document.getElementById('taskList');
const notice = document.getElementById('notice');
const dialog = document.getElementById('editor');
const form = document.getElementById('taskForm');
const saveButton = document.getElementById('save');
const formError = document.getElementById('formError');
let tasks = [];
let editingId = null;

async function api(url, options = {}) {
  let response;
  try {
    response = await fetch(url, { ...options, headers: { 'Content-Type': 'application/json', ...(options.headers || {}) } });
  } catch {
    throw new Error('Nu se poate comunica cu serverul.');
  }
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Eroare HTTP ${response.status}`);
  return data;
}

function showNotice(message, success = false) {
  notice.textContent = message;
  notice.classList.toggle('success', success);
}

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}

function render() {
  document.getElementById('countAll').textContent = String(tasks.length);
  document.getElementById('countOpen').textContent = String(tasks.filter(t => !t.completed).length);
  document.getElementById('countDone').textContent = String(tasks.filter(t => t.completed).length);
  list.replaceChildren();
  if (!tasks.length) {
    list.append(element('div', 'empty', 'Nu ai taskuri încă. Apasă „Task nou” pentru a începe.'));
    return;
  }
  const priorities = { low: 'Scăzută', medium: 'Medie', high: 'Ridicată' };
  for (const task of tasks) {
    const row = element('article', `task${task.completed ? ' completed' : ''}`);
    const toggle = element('input', 'task-toggle');
    toggle.type = 'checkbox';
    toggle.checked = task.completed;
    toggle.setAttribute('aria-label', `Marchează ${task.title} ca ${task.completed ? 'nefinalizat' : 'finalizat'}`);
    toggle.addEventListener('change', async () => {
      toggle.disabled = true;
      try {
        await api(`/api/tasks/${task.id}`, { method: 'PATCH', body: JSON.stringify({ completed: toggle.checked }) });
        await loadTasks();
      } catch (error) { showNotice(error.message); toggle.checked = task.completed; toggle.disabled = false; }
    });
    const body = element('div', 'task-body');
    body.append(element('div', 'task-title', task.title));
    if (task.description) body.append(element('div', 'task-description', task.description));
    const meta = element('div', 'task-meta');
    meta.append(element('span', `priority ${task.priority}`, priorities[task.priority] || task.priority));
    if (task.due_date) meta.append(element('span', '', `Termen: ${task.due_date}`));
    body.append(meta);
    const actions = element('div', 'task-actions');
    const edit = element('button', 'secondary', 'Editează');
    edit.type = 'button';
    edit.addEventListener('click', () => openEditor(task));
    const remove = element('button', 'secondary danger', 'Șterge');
    remove.type = 'button';
    remove.addEventListener('click', async () => {
      if (!confirm(`Ștergi taskul „${task.title}”?`)) return;
      try { await api(`/api/tasks/${task.id}`, { method: 'DELETE' }); await loadTasks(); showNotice('Taskul a fost șters.', true); }
      catch (error) { showNotice(error.message); }
    });
    actions.append(edit, remove);
    row.append(toggle, body, actions);
    list.append(row);
  }
}

async function loadTasks() {
  try {
    const response = await api('/api/tasks');
    tasks = response.items;
    showNotice('');
    render();
  } catch (error) {
    showNotice(error.message);
    list.replaceChildren(element('div', 'empty', 'Lista nu este disponibilă. Verifică dacă PostgreSQL este pornit.'));
  }
}

function openEditor(task = null) {
  editingId = task ? task.id : null;
  form.reset();
  formError.textContent = '';
  document.getElementById('formTitle').textContent = task ? 'Editează taskul' : 'Task nou';
  if (task) {
    form.elements.title.value = task.title;
    form.elements.description.value = task.description;
    form.elements.priority.value = task.priority;
    form.elements.due_date.value = task.due_date || '';
  }
  dialog.showModal();
  form.elements.title.focus();
}

document.getElementById('newTask').addEventListener('click', () => openEditor());
document.getElementById('closeDialog').addEventListener('click', () => dialog.close());
document.getElementById('cancel').addEventListener('click', () => dialog.close());
form.addEventListener('submit', async event => {
  event.preventDefault();
  formError.textContent = '';
  const title = form.elements.title.value.trim();
  if (!title) { formError.textContent = 'Titlul este obligatoriu.'; return; }
  const payload = {
    title,
    description: form.elements.description.value,
    priority: form.elements.priority.value,
    due_date: form.elements.due_date.value || null
  };
  saveButton.disabled = true;
  try {
    await api(editingId ? `/api/tasks/${editingId}` : '/api/tasks', {
      method: editingId ? 'PATCH' : 'POST', body: JSON.stringify(payload)
    });
    dialog.close();
    await loadTasks();
    showNotice(editingId ? 'Taskul a fost actualizat.' : 'Taskul a fost creat.', true);
  } catch (error) { formError.textContent = error.message; }
  finally { saveButton.disabled = false; }
});
loadTasks();
