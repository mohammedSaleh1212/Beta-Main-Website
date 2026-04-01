const db = require('../config/db')
const Position = {
    create:async(positionData) => {
        try {

            const sql = `
                INSERT INTO open_positions (
                    en_title, en_description, en_department, en_location, en_type,
                    en_responsibilities, en_qualifications, en_preferredSkills,
                    ar_title, ar_description, ar_department, ar_location, ar_type,
                    ar_responsibilities, ar_qualifications, ar_preferredSkills
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

            const values = [
                positionData.en_title, positionData.en_description, positionData.en_department, positionData.en_location, positionData.en_type,
                positionData.en_responsibilities, positionData.en_qualifications, positionData.en_preferredSkills,
                positionData.ar_title, positionData.ar_description, positionData.ar_department, positionData.ar_location, positionData.ar_type,
                positionData.ar_responsibilities, positionData.ar_qualifications, positionData.ar_preferredSkills
            ];

            const [result] = await db.query(sql, values);
                        // Fetch the newly inserted open position using insertId
                        const [newPosition] = await db.query('SELECT * FROM open_positions WHERE id = ?', [result.insertId]);

                        return newPosition[0];  
        } catch (error) {
            throw new Error(`Database error: ${error.message}`);
        }
    },
    getAll: async () => {
        try {
            // SQL query to fetch all open positions
            const sql = 'SELECT * FROM open_positions';
            
            // Execute the query and get the results
            const [results] = await db.query(sql);
            
            return results;
        } catch (error) {
            console.error(error);
            throw new Error(`Database error: ${error.message}`);
        }
    },
    update: async (id, updateData) => {
        try {
            // Initialize fields array to hold the set part of the SQL
            const fields = [];
            const values = [];

            // Dynamically add fields to the query only if they are present in the updateData
            Object.keys(updateData).forEach((key) => {
                if (updateData[key]) {
                    fields.push(`${key} = ?`);
                    values.push(updateData[key]);
                }
            });

            // Check if any fields are provided
            if (fields.length === 0) {
                throw new Error('No fields to update');
            }

            // Construct SQL query dynamically
            let sql = `UPDATE open_positions SET ${fields.join(', ')} WHERE id = ?`;
            values.push(id); // Append the ID at the end to update the correct position

 

            // Execute the query
            const [result] = await db.query(sql, values);

            return result;

        } catch (error) {
            throw new Error(`Database error: ${error.message}`);
        }
    },
    delete: async (id) => {
        try {
            // SQL query to delete the open position by ID
            const sql = 'DELETE FROM open_positions WHERE id = ?';

            // Execute the query with the ID
            const [result] = await db.query(sql, [id]);

            return result;

        } catch (error) {
            throw new Error(`Database error: ${error.message}`);
        }
    }
}
module.exports = Position