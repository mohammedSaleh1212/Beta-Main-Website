const ServiceIcon = {

     deleteIcons:async(connection, serviceId, iconIds) => {
        try {
            const query = 'DELETE FROM service_icons WHERE id IN (?) AND service_id = ?';
            await connection.query(query, [iconIds, serviceId]);
            return { success: true, message: 'Icons deleted successfully' };
        } catch (error) {
            throw new Error('database error' + error.message);
        }
    },
    
    // Function to add new icons
     addIcons:async(connection, serviceId, newIcons) =>{
        try {
            const insertPromises = newIcons.map(icon =>
                connection.query(
                    'INSERT INTO service_icons (service_id, icon_name, en_title, ar_title) VALUES (?, ?, ?, ?)',
                    [serviceId, icon.icon_name, icon.en_title, icon.ar_title]
                )
            );
            await Promise.all(insertPromises);
            return { success: true, message: 'Icons added successfully' };
        } catch (error) {
            throw new Error('database error' + error.message);
        }
    },
    
    // // Function to update existing icons
    //   updateIcons:async(connection, serviceId, iconUpdates)=> {
    //     try {
    //         const updatePromises = iconUpdates.map(icon =>
    //             connection.query(
    //                 'UPDATE service_icons SET ar_title = ? WHERE id = ? AND service_id = ?',
    //                 [icon.ar_title, icon.id, serviceId]
    //             )
    //         );
    //         await Promise.all(updatePromises);
    //         return { success: true, message: 'Icons updated successfully' };
    //     } catch (error) {
    //         throw new Error('database error' + error.message);
    //     }
    // }
    updateIcons: async (connection, serviceId, iconUpdates) => {
        try {
            const updatePromises = iconUpdates.map(icon => {
                const updateFields = [];
                const values = [];
    
                // Check if the user has provided 'ar_title', 'en_title', or 'iconName'
                if (icon.ar_title) {
                    updateFields.push('ar_title = ?');
                    values.push(icon.ar_title);
                }
                if (icon.en_title) {
                    updateFields.push('en_title = ?');
                    values.push(icon.en_title);
                }
                if (icon.icon_name) {
                    updateFields.push('icon_name = ?');
                    values.push(icon.icon_name);
                }
    
                // Always need the icon id and service id to update the record
                if (updateFields.length === 0) {
                    throw new Error('No fields to update');
                }
    
                // Add the serviceId and iconId to the end of the values array for the WHERE clause
                values.push(serviceId, icon.id);
    
                // Construct the query dynamically
                const query = `UPDATE service_icons SET ${updateFields.join(', ')} WHERE id = ? AND service_id = ?`;
                console.log(query)
    
                return connection.query(query, values);
            });
    
            await Promise.all(updatePromises);
    
            return { success: true, message: 'Icons updated successfully' };
        } catch (error) {
            throw new Error('Database error: ' + error.message);
        }
    }
    
}
module.exports = ServiceIcon