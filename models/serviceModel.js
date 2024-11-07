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
                        [serviceId, icon.icon_name, icon.en_title, icon.ar_title]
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
                    icon_name: icon_name,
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
    update: async (serviceId, updateFields) => {
        const connection = await db.getConnection();

        try {
            // Begin transaction to ensure atomicity
            await connection.beginTransaction();
    
            // Build the SET clause and the values for the UPDATE query dynamically
            const setClause = [];
            const values = [];
    
            // Dynamically add fields to update in the services table
            for (const key in updateFields) {
                if (updateFields[key] !== undefined && key !== 'icons') {
                    setClause.push(`${key} = ?`);
                    values.push(updateFields[key]);
                }
            }
    
            if (setClause.length === 0) {
                throw new Error('No valid fields to update');
            }
    
            // Add the serviceId to the values
            values.push(serviceId);
    
            // Update the service in the `services` table
            const query = `UPDATE services SET ${setClause.join(', ')} WHERE id = ?`;
            await connection.query(query, values);
    
            // If icons were provided in the update, handle that in the service_icons table
            if (updateFields.icons) {
                // Delete existing icons for this service (optional: you can modify this logic if necessary)
                await connection.query('DELETE FROM service_icons WHERE service_id = ?', [serviceId]);
    
                // Insert updated icons into the service_icons table
                const iconPromises = updateFields.icons.map(icon =>
                    connection.query(
                        'INSERT INTO service_icons (service_id, icon_name, en_title, ar_title) VALUES (?, ?, ?, ?)',
                        [serviceId, icon.icon_name, icon.en_title, icon.ar_title]
                    )
                );
    
                await Promise.all(iconPromises);
            }
    
            // Commit the transaction
            await connection.commit();
    
            return {
                success: true,
                message: 'Service updated successfully'
            };
        } catch (error) {
            // Rollback if an error occurs
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
        },
    
        
        // Function to delete a service and its associated icons
         delete:async(serviceId) =>  {
            const connection = await db.getConnection();
        
            try {
                // Begin transaction to ensure atomicity
                await connection.beginTransaction();
        
                // Delete icons associated with the service
                await connection.query('DELETE FROM service_icons WHERE service_id = ?', [serviceId]);
        
                // Delete the service itself
                await connection.query('DELETE FROM services WHERE id = ?', [serviceId]);
        
                // Commit the transaction
                await connection.commit();
        
                return {
                    success: true,
                    message: 'Service and associated icons deleted successfully'
                };
            } catch (error) {
                // Rollback if an error occurs
                await connection.rollback();
                throw error;
            } finally {
                connection.release();
            }
        }
        
        
}
module.exports = Service