// models/userModel.js
const db = require('../config/db'); // الاتصال بقاعدة البيانات

const User = {
  getAllUsers: () => {
    
    return db.query('SELECT id, username, email,phone, role FROM users');
  },

  getUserById: (id) => {
    return db.query('SELECT id, username, email,phone, role FROM users WHERE id = ?', [id]);
  },

  getUserByEmail: async(email) => {

    try {
      const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
      return rows;

    }
    catch(error) {
      throw new Error(`database error: ${error.message}`)
    }
  },

  getUserByPhone: async(phone) => {
    try {

      const [rows] = await db.query('SELECT * FROM users WHERE phone = ?', [phone]);
      return rows;
    }
    catch(error) {
      throw new Error(`database error: ${error.message}`)
    }
    },
    getUserByUsername:async(username) => {
      try {

        const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        return rows;
      }
      catch(error) {
        throw new Error(`database error: ${error.message}`)
      }
    },


  registerUser: async (f_name, l_name, phone, hashedPassword, role, email,username) => {
    try {
      const [result] = await db.query('INSERT INTO users (f_name, l_name, phone, password, role, email, username) VALUES (?, ?, ?, ?, ?, ?, ?)', [f_name, l_name, phone, hashedPassword, role, email,username]);
      return result; // Return the result to access insertId
    } catch (error) {
      throw new Error(`Database error: ${error.message}`); // Capture and throw the error
    }
  },
  

  updateUser: (id, fieldsToUpdate) => {
    const keys = Object.keys(fieldsToUpdate);
    const values = Object.values(fieldsToUpdate);
    const setQuery = keys.map((key) => `${key} = ?`).join(', ');
    return db.query(`UPDATE users SET ${setQuery} WHERE id = ?`, [...values, id]);
  },

  deleteUser: (id) => {
    return db.query('DELETE FROM users WHERE id = ?', [id]);
  },

  updatePassword: (id, hashedPassword) => {
    return db.query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, id]);
  },

    // البحث عن المستخدم بواسطة البريد الإلكتروني
    getByEmail: (email) => {
      return db.query('SELECT * FROM users WHERE email = ?', [email]);
    },
  
    // تحديث resetToken و resetTokenExpiry
    updateResetToken: (email, resetToken, resetTokenExpiry) => {
      return db.query(
        'UPDATE users SET resetToken = ?, resetTokenExpiry = ? WHERE email = ?',
        [resetToken, resetTokenExpiry, email]
      );
    },
  
    // تحقق من صلاحية resetToken
    verifyResetToken: (token) => {
      return db.query(
        'SELECT * FROM users WHERE resetToken = ? AND resetTokenExpiry > ?',
        [token, Date.now()]
      );
    },

     // تحديث كلمة المرور وإزالة resetToken
  resetPassword: (token, newPassword) => {
    return db.query(
      'UPDATE users SET password = ?, resetToken = NULL, resetTokenExpiry = NULL WHERE resetToken = ?',
      [newPassword, token]
    );
  },
  checkUserExistance:async(id) => {
    try {

      const query = 'SELECT 1 FROM users WHERE id = ? LIMIT 1';
      const [result] = await db.query(query,[id])
      return result.length > 0
    }
    catch(error) {
      throw new Error(`Database error: ${error.message} `)
    }
  }


};

module.exports = User;
