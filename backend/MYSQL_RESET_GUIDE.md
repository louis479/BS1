# How to Reset MySQL Root Password (Step-by-Step)

Since you are unable to login to MySQL as root (even with `sudo`), we need to reset the root password.

## 1. Stop MySQL Service
First, stop the running MySQL service:
```bash
sudo service mysql stop
```

## 2. Start MySQL in Safe Mode
This special mode allows logging in without a password check.
```bash
sudo mysqld_safe --skip-grant-tables --skip-networking &
```
*(Press Enter if the command doesn't return to the prompt immediately)*

## 3. Login without Password
Now confirm you can connect:
```bash
mysql -u root
```

## 4. Reset Password
Inside the MySQL prompt `mysql>`, execute these commands EXACTLY:

1. **Load privilege tables:**
   ```sql
   FLUSH PRIVILEGES;
   ```

2. **Set your new password** (Replace `new_password` with your desired password):
   ```sql
   ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'new_password';
   ```
   *(If this gives an error, try this alternative command instead):*
   ```sql
   UPDATE mysql.user SET authentication_string=PASSWORD('new_password') WHERE User='root';
   ```

3. **Apply changes and exit:**
   ```sql
   FLUSH PRIVILEGES;
   EXIT;
   ```

## 5. Restart MySQL Normally
Kill the safe mode process and start the normal service:
```bash
sudo killall mysqld
sudo service mysql start
```

## 6. Update Your Configuration
Update your `.env` file (`BS1/backend/.env`) with the new password:
```env
DB_PASS=new_password
```

## 7. Verify Everything Works
Run the test script again to confirm the connection is successful:
```bash
node test-db-connection.js
```

Then start your server:
```bash
npm start
```
