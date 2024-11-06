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
    }
}
module.exports = Position