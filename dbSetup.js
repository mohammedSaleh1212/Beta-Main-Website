const mysql = require('mysql2');

// إعداد الاتصال بقاعدة البيانات (بدون تحديد قاعدة البيانات هنا)
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root', // استخدم اسم المستخدم الخاص بك
  password: '',
  multipleStatements: true,  // استخدم كلمة المرور الخاصة بك
});

// سكربتات SQL لإنشاء قاعدة البيانات والجداول
const createDatabase = `CREATE DATABASE IF NOT EXISTS main_website;`;
// const useDatabase = `USE main_website;`;
const createTables = `
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  f_name VARCHAR(50) NOT NULL,
  l_name VARCHAR(50) NOT NULL,
  email VARCHAR(100) UNIQUE NULL,
  phone VARCHAR(15) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
`


// تنفيذ إنشاء قاعدة البيانات
connection.query(createDatabase, (err) => {
  if (err) {
    console.error('Error creating database:', err.message);
    return;
  }
  console.log('Database created successfully.');

  // تحديد قاعدة البيانات للاستخدام
  connection.changeUser({ database: 'main_website' }, (err) => {
    if (err) {
      console.error('Error switching to database:', err.message);
      return;
    }
    console.log('Switched to main_website database.');

    // تنفيذ إنشاء الجداول
    connection.query(createTables, (err) => {
      if (err) {

        console.error('Error executing script:', err);
        return;
      }
      console.log('Database and tables created successfully!');

      connection.end(); // إنهاء الاتصال بقاعدة البيانات
    })
  })
});
