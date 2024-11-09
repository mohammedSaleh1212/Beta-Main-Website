const ServiceIcon = {

  
    deleteIcons: async (connection, serviceId, iconIds) => {
        try {
            // Ensure iconIds is an array and has at least one ID
            if (!Array.isArray(iconIds) || iconIds.length === 0) {
                return { success: false, message: 'No icon IDs provided' };
            }
    
            // Prepare the SQL query
            const query = 'DELETE FROM service_icons WHERE id IN (?) AND service_id = ?';
    
            // Execute the query with the array of icon IDs and the service ID
            await connection.query(query, [iconIds, serviceId]);
    
            return { success: true, message: 'Icons deleted successfully' };
        } catch (error) {
            throw new Error('Database error: ' + error.message);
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
            // Create an array of promises to handle multiple icon updates
            const updatePromises = iconUpdates.map(async (icon) => {
                const updateFields = [];
                const values = [];
    
                // Check if the user has provided 'ar_title', 'en_title', or 'icon_name'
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
    
                // If no fields are provided to update, throw an error
                if (updateFields.length === 0) {
                    throw new Error('No fields to update');
                }
    
                // Add the serviceId and iconId to the end of the values array for the WHERE clause
                values.push( parseInt(icon.id),parseInt(serviceId));
    
                // Construct the query dynamically
                const query = `UPDATE service_icons SET ${updateFields.join(', ')} WHERE id = ? AND service_id = ?`;
                console.log('Executing query:', query);
                console.log('With values:', values);
      
    
                // Execute the query and return the result
                // const [result] = await connection.execute(query,values) // Use `execute` instead of `query` if using mysql2 or similar
                const [result] = await connection.execute(query,values) // Use `execute` instead of `query` if using mysql2 or similar
                console.log(result)
    
                // Check if any rows were affected
                if (result.affectedRows === 0) {
                    console.log('No rows were updated for icon id:', icon.id);
                } else {
                    console.log('Successfully updated icon id:', icon.id);
                }
            });
    
            // Wait for all updates to complete
            await Promise.all(updatePromises);
    
            return { success: true, message: 'Icons updated successfully' };
        } catch (error) {
            console.error('Error during icon update:', error);
            throw new Error('Database error: ' + error.message);
        }
    }
    
    
}
module.exports = ServiceIcon