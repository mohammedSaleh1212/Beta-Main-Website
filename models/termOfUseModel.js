const db = require('../config/db');  // Your database connection


const termsOfUseModel = {
    // Get all terms of use
    getAll: async () => {
        try {
            const [results] = await db.query('SELECT * FROM terms_of_use');
            return results;
        } catch (error) {
            throw new Error(`Database error: ${error.message}`);
        }
    },



    updateTerm: async (id, en_content, ar_content) => {
        try {
            // Initialize the SQL query and parameters
            let sql = 'UPDATE terms_of_use SET ';
            const fields = [];
            const values = [];

            // Add fields to be updated dynamically
            if (en_content !== undefined) {
                fields.push('en_content = ?');
                values.push(en_content);
            }
            if (ar_content !== undefined) {
                fields.push('ar_content = ?');
                values.push(ar_content);
            }

            // If no fields are provided, return early
            if (fields.length === 0) {
                throw new Error('No fields to update');
            }

            // Append the WHERE clause
            sql += fields.join(', ') + ' WHERE id = ?';
            values.push(id);

            // Execute the query and return the result
            const [result] = await db.query(sql, values);
            return result;
        } catch (error) {
            throw new Error(`Database error: ${error.message}`);
        }
    },
};

module.exports = termsOfUseModel;

