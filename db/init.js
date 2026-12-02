const fs = require('fs');
const path = require('path');
const pool = require('../src/db');

(async () => {
  try {
    const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    await pool.query(sql);
    console.log('Tabelul tasks este pregătit.');
  } catch (error) {
    console.error('Inițializarea bazei de date a eșuat:', error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
