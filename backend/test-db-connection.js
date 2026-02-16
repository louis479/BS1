require('dotenv').config();
const mysql = require('mysql2');

console.log('Testing database connection with settings:');
console.log(`Host: ${process.env.DB_HOST}`);
console.log(`User: ${process.env.DB_USER}`);
console.log(`Database: ${process.env.DB_NAME}`);
console.log('Password: [HIDDEN]');

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
});

connection.connect((err) => {
    if (err) {
        console.error('❌ Connection Failed:', err.message);
        if (err.code === 'ER_ACCESS_DENIED_ERROR') {
            console.error('👉 The password in your .env file is incorrect.');
        } else if (err.code === 'ECONNREFUSED') {
            console.error('👉 MySQL is not running or not listening on the configured port.');
        } else if (err.code === 'ER_BAD_DB_ERROR') {
            console.error(`👉 The database "${process.env.DB_NAME}" does not exist.`);
        }
        process.exit(1);
    }
    console.log('✅ Connection Successful!');
    connection.end();
    process.exit(0);
});
