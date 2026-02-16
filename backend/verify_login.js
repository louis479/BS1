require('dotenv').config();
const mysql = require('mysql2');
const bcrypt = require('bcrypt');

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
});

const checkAdmin = async () => {
    try {
        const [users] = await db.promise().query('SELECT * FROM users WHERE email = ?', ['admin@swahilipothub.co.ke']);

        if (users.length === 0) {
            console.log('❌ Admin user not found');
            process.exit(1);
        }

        const admin = users[0];
        console.log('User found:', admin.email);
        console.log('Stored Hash:', admin.password_hash);

        const match = await bcrypt.compare('admin123', admin.password_hash);

        if (match) {
            console.log('✅ Password "admin123" matches the stored hash!');
        } else {
            console.log('❌ Password "admin123" DOES NOT match the stored hash.');

            // Generate the correct hash for admin123 to see what it should be
            const newHash = await bcrypt.hash('admin123', 10);
            console.log('Expected Hash for "admin123":', newHash);

            // Update the password in DB
            console.log('Re-setting admin password to "admin123"...');
            await db.promise().query('UPDATE users SET password_hash = ? WHERE id = ?', [newHash, admin.id]);
            console.log('✅ Admin password updated successfully.');
        }

    } catch (error) {
        console.error('Error:', error);
    } finally {
        db.end();
    }
};

checkAdmin();
