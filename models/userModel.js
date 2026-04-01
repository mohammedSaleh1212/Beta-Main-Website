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
    }


};

module.exports = User;
