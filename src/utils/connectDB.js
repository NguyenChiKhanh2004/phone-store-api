// const mysql = require('mysql2/promise');
// require('dotenv').config();
// const pool =  mysql.createPool({
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME,
//     port: process.env.DB_PORT,
// });

// module.exports = pool;
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    max: 10,               // số connection tối đa
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

// Test kết nối (khuyến nghị)
pool.on('connect', () => {
    console.log('✅ PostgreSQL connected');
});

pool.on('error', (err) => {
    console.error('❌ PostgreSQL error', err);
    process.exit(1);
});

module.exports = pool;
