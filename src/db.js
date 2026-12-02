const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || 'dailyhub_db',
  user: process.env.DB_USER || 'dailyhub',
  password: process.env.DB_PASSWORD || 'dailyhub_local',
  connectionTimeoutMillis: 2500
});

module.exports = pool;
