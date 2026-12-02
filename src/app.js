const express = require('express');
const path = require('path');
const pool = require('./db');
const { validateTask, validId } = require('./validation');

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));
app.use(express.static(path.join(__dirname, '..', 'public')));

const selectFields = 'id, title, description, priority, to_char(due_date, \'YYYY-MM-DD\') AS due_date, completed, created_at, updated_at';

app.get('/api/tasks', async (req, res, next) => {
  try {
    const { rows } = await pool.query(`SELECT ${selectFields} FROM tasks ORDER BY completed ASC, created_at DESC, id DESC`);
    res.json({ items: rows });
  } catch (error) { next(error); }
});

app.post('/api/tasks', async (req, res, next) => {
  const { error, value } = validateTask(req.body);
  if (error) return res.status(400).json({ error });
  try {
    const { rows } = await pool.query(
      `INSERT INTO tasks (title, description, priority, due_date, completed)
       VALUES ($1, $2, $3, $4, $5) RETURNING ${selectFields}`,
      [value.title, value.description ?? '', value.priority ?? 'medium', value.due_date ?? null, value.completed ?? false]
    );
    res.status(201).json(rows[0]);
  } catch (error) { next(error); }
});

app.patch('/api/tasks/:id', async (req, res, next) => {
  if (!validId(req.params.id)) return res.status(400).json({ error: 'ID invalid.' });
  const { error, value } = validateTask(req.body, { partial: true });
  if (error) return res.status(400).json({ error });
  const columns = Object.keys(value);
  const setters = columns.map((col, i) => `${col} = $${i + 1}`);
  try {
    const { rows } = await pool.query(
      `UPDATE tasks SET ${setters.join(', ')}, updated_at = NOW()
       WHERE id = $${columns.length + 1} RETURNING ${selectFields}`,
      [...columns.map(key => value[key]), req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Taskul nu există.' });
    res.json(rows[0]);
  } catch (error) { next(error); }
});

app.delete('/api/tasks/:id', async (req, res, next) => {
  if (!validId(req.params.id)) return res.status(400).json({ error: 'ID invalid.' });
  try {
    const { rowCount } = await pool.query('DELETE FROM tasks WHERE id = $1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Taskul nu există.' });
    res.status(204).end();
  } catch (error) { next(error); }
});

app.use('/api', (req, res) => res.status(404).json({ error: 'Endpoint inexistent.' }));
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ error: 'JSON invalid.' });
  }
  if (error.type === 'entity.too.large') return res.status(413).json({ error: 'Cerere prea mare.' });
  console.error(error.message);
  res.status(503).json({ error: 'Serviciul de date nu este disponibil. Verifică PostgreSQL.' });
});

module.exports = app;
