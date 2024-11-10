// models/userModel.js
const db = require('../config/db'); // الاتصال بقاعدة البيانات

const User = {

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
  

  


};

module.exports = User;
