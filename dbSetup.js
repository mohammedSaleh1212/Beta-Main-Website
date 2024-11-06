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
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    button_text VARCHAR(100),     -- Text for the button
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS service_features (
    id INT AUTO_INCREMENT PRIMARY KEY,
    service_id INT,                     -- Foreign key to services table
    feature_name VARCHAR(100),          -- Name of the feature (e.g., 'Design', 'Speed', 'Security')
    feature_icon VARCHAR(255),          -- Icon for the feature (optional)
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS social_media_links (
    id INT AUTO_INCREMENT PRIMARY KEY,     -- Unique identifier for each social media link
    ar_title VARCHAR(255) NOT NULL,         -- Title in Arabic (e.g., 'فيسبوك')
    en_title VARCHAR(255) NOT NULL,         -- Title in English (e.g., 'Facebook')
    icon_name VARCHAR(100) NOT NULL,        -- Icon name, e.g., 'fa-facebook'
    href VARCHAR(255) NOT NULL            -- URL to the social media profile

);
CREATE TABLE IF NOT EXISTS open_positions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    en_title VARCHAR(255) NOT NULL,
    en_description TEXT,                      -- English Description
    en_department VARCHAR(255),
    en_location VARCHAR(255),
    en_type VARCHAR(100),
    en_responsibilities LONGTEXT,             -- English Responsibilities (HTML)
    en_qualifications LONGTEXT,               -- English Qualifications (HTML)
    en_preferredSkills LONGTEXT,              -- English Preferred Skills (HTML)
    
    ar_title VARCHAR(255) NOT NULL,
    ar_description TEXT,                      -- Arabic Description
    ar_department VARCHAR(255),
    ar_location VARCHAR(255),
    ar_type VARCHAR(100),
    ar_responsibilities LONGTEXT,             -- Arabic Responsibilities (HTML)
    ar_qualifications LONGTEXT,               -- Arabic Qualifications (HTML)
    ar_preferredSkills LONGTEXT
);
CREATE TABLE IF NOT EXISTS terms_of_use (
    id INT AUTO_INCREMENT PRIMARY KEY,
    en_content TEXT NOT NULL,
    ar_content TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS privacy_policy (
    id INT AUTO_INCREMENT PRIMARY KEY,
    en_content TEXT NOT NULL,
    ar_content TEXT NOT NULL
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
