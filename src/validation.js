const priorities = new Set(['low', 'medium', 'high']);

function validateTask(body, { partial = false } = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Datele trimise trebuie să fie un obiect JSON.' };
  }
  const allowed = new Set(['title', 'description', 'priority', 'due_date', 'completed']);
  const keys = Object.keys(body);
  if (keys.some(key => !allowed.has(key))) return { error: 'Cererea conține câmpuri necunoscute.' };
  if (partial && keys.length === 0) return { error: 'Trimite cel puțin un câmp de modificat.' };
  if (!partial && !Object.hasOwn(body, 'title')) return { error: 'Titlul este obligatoriu.' };

  const result = {};
  if (Object.hasOwn(body, 'title')) {
    if (typeof body.title !== 'string' || body.title.trim().length === 0 || body.title.trim().length > 200) {
      return { error: 'Titlul trebuie să conțină între 1 și 200 de caractere.' };
    }
    result.title = body.title.trim();
  }
  if (Object.hasOwn(body, 'description')) {
    if (typeof body.description !== 'string' || body.description.length > 2000) {
      return { error: 'Descrierea trebuie să fie text de maximum 2000 de caractere.' };
    }
    result.description = body.description.trim();
  }
  if (Object.hasOwn(body, 'priority')) {
    if (!priorities.has(body.priority)) return { error: 'Prioritatea trebuie să fie low, medium sau high.' };
    result.priority = body.priority;
  }
  if (Object.hasOwn(body, 'due_date')) {
    if (body.due_date !== null && (typeof body.due_date !== 'string' || !isValidDate(body.due_date))) {
      return { error: 'Data limită trebuie să fie o dată validă în format YYYY-MM-DD sau null.' };
    }
    result.due_date = body.due_date;
  }
  if (Object.hasOwn(body, 'completed')) {
    if (typeof body.completed !== 'boolean') return { error: 'Câmpul completed trebuie să fie boolean.' };
    result.completed = body.completed;
  }
  return { value: result };
}

function isValidDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [year, month, day] = s.split('-').map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  return d.getUTCFullYear() === year && d.getUTCMonth() === month - 1 && d.getUTCDate() === day;
}

function validId(id) { return /^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id)); }
module.exports = { validateTask, isValidDate, validId };
