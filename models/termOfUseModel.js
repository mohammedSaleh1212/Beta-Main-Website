const db = require('../config/db');  // Your database connection


const termsOfUseModel = {
    // Get all terms of use
    getAll: async () => {
        try {
            const [results] = await db.query('SELECT * FROM terms_of_use');
            return results[0];
        } catch (error) {
            throw new Error(`Database error: ${error.message}`);
        }
    },

    updateTerms: async (id, fieldsToUpdate) => {
        try {
            // Dynamically build the SQL query based on the fields provided
            let sql = 'UPDATE terms_of_use SET ';
            const values = [];
            const fields = [];

            // Add the fields to the SQL query
            Object.keys(fieldsToUpdate).forEach(field => {
                fields.push(`${field} = ?`);  // Add field assignment like en_content = ?
                values.push(fieldsToUpdate[field]);  // Add the value to the array
            });

            // Add the WHERE clause
            sql += fields.join(', ') + ' WHERE id = ?';
            values.push(id);

            // Execute the query
            const [result] = await db.query(sql, values);

            // Log the result to inspect it
            console.log('Query result:', result); // Check the result structure

            return result;
        } catch (error) {
            throw new Error(`Database error: ${error.message}`);
        }
    }

};


module.exports = termsOfUseModel;

