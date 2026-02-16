require('dotenv').config();
const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    multipleStatements: true
});

const seedData = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');

db.connect((err) => {
    if (err) {
        console.error('❌ Connection Failed:', err.message);
        process.exit(1);
    }
    console.log('✅ Changes applied to database...');

    db.query(seedData, (err, results) => {
        if (err) {
            console.error('❌ Seed Failed:', err.message);
            process.exit(1);
        }
        console.log('✅ Seed data inserted successfully!');
        db.end();
    });
});
