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
        const connection = await db.getConnection();

    try {
        // Query to get services and associated icons
        const [services] = await connection.query(`
            SELECT s.id, s.en_title, s.ar_title, s.en_description, s.ar_description, i.icon_name, i.en_title AS icon_en_title, i.ar_title AS icon_ar_title
            FROM services s
            LEFT JOIN service_icons i ON s.id = i.service_id
        `);

        // Group the services by ID to associate each service with its icons
        const groupedServices = services.reduce((acc, service) => {
            const { id, en_title, ar_title, en_description, ar_description, icon_name, icon_en_title, icon_ar_title } = service;

            // If the service doesn't exist in the accumulator, create it
            if (!acc[id]) {
                acc[id] = {
                    id,
                    en_title,
                    ar_title,
                    en_description,
                    ar_description,
                    icons: []
                };
            }

            // Add the icon to the icons array for the current service
            if (icon_name) {
                acc[id].icons.push({
                    iconName: icon_name,
                    en_title: icon_en_title,
                    ar_title: icon_ar_title
                });
            }

            return acc;
        }, {});

        // Convert the accumulator object to an array of services
        return Object.values(groupedServices);

    } catch (error) {
        throw new Error('failed' + error.message);
    } finally {
        connection.release();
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