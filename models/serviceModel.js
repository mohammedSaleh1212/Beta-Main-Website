const db = require('../config/db')
const Service = {
    create:async(service) => {
        const connection = await db.getConnection()
        try {
            await connection.beginTransaction()
                    // Insert the service
        const [serviceResult] = await connection.query(
            'INSERT INTO services (en_title, ar_title, en_description, ar_description) VALUES (?, ?, ?, ?)',
            [service.en_title, service.ar_title, service.en_description, service.ar_description]
        );
        const serviceId = serviceResult.insertId;
                // Insert each icon associated with the service
                const iconPromises = service.icons.map(icon =>
                    connection.query(
                        'INSERT INTO service_icons (service_id, icon_name, en_title, ar_title) VALUES (?, ?, ?, ?)',
                        [serviceId, icon.iconName, icon.en_title, icon.ar_title]
                    )
                );
        
                await Promise.all(iconPromises);
                await connection.commit();
                return {
                    success: true,
                    message: 'Service and icons added successfully',
                    serviceId
                };
        



        } catch (error) {
        // Rollback the transaction in case of an error
        await connection.rollback();
        return {
            success: false,
            message: 'Failed to add service and icons',
            error
        };        
    }
    finally{
        connection.release() 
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
module.exports = Service