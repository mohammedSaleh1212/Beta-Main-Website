const mysql = require('mysql2');

// إعداد الاتصال بقاعدة البيانات (بدون تحديد قاعدة بيانات هنا)
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root', // اسم المستخدم الخاص بك
  password: '', // كلمة المرور الخاصة بك
  multipleStatements: true, // يسمح بتنفيذ أوامر متعددة
});

// سكربتات SQL لإنشاء قاعدة البيانات والجداول
const createDatabase = `CREATE DATABASE IF NOT EXISTS ecommerce_accounting;`;

const createTables = `
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  role ENUM('admin', 'data_entry') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  stock_quantity INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sales (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  quantity_sold INT NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  sales_rep_percentage DECIMAL(5,2),
  delivery_cost DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE IF NOT EXISTS expenses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type ENUM('advertising', 'transport', 'miscellaneous') NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS inventory (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  remaining_stock INT NOT NULL,
  alert_threshold INT DEFAULT 5,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE IF NOT EXISTS permissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  can_view_ads BOOLEAN DEFAULT FALSE,
  can_view_profits BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
`;

// تنفيذ إنشاء قاعدة البيانات
connection.query(createDatabase, (err) => {
  if (err) {
    console.error('❌ Error creating database:', err.message);
    return;
  }
  console.log('✅ Database created successfully.');

  // تحديد قاعدة البيانات للاستخدام
  connection.changeUser({ database: 'ecommerce_accounting' }, (err) => {
    if (err) {
      console.error('❌ Error switching to database:', err.message);
      return;
    }
    console.log('✅ Switched to ecommerce_accounting database.');

    // تنفيذ إنشاء الجداول
    connection.query(createTables, (err) => {
      if (err) {
        console.error('❌ Error executing script:', err);
        return;
      }
      console.log('✅ Database and tables created successfully!');
      connection.end(); // إنهاء الاتصال بقاعدة البيانات
    });
  });
});
