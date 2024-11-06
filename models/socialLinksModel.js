const db = require('../config/db')

const Social = {
    getAll:async() => {
        try {
            const [results] = await db.query('SELECT * FROM social_media_links');
            return results;
        } catch (error) {
            throw new Error(`database error: ${error.message}`); // Propagate error to be handled by controller
        }
    
    },
    update:async(id,platform_name,profile_url) => {
        try {
        // Construct the SQL query dynamically based on provided fields
        let sql = 'UPDATE social_media_links SET ';
        const fields = [];
        const values = [];

        if (platform_name) {
            fields.push('platform_name = ?');
            values.push(platform_name);
        }
        if (profile_url) {
            fields.push('profile_url = ?');
            values.push(profile_url);
        }

        sql += fields.join(', ') + ' WHERE id = ?';
        values.push(id);

        // Execute the query and return the result
        const [result] = await db.query(sql, values);
        return result;
        }
        catch(error) {
            throw new Error(`database errorL ${error.message}`)
        }
    }
}
module.exports = Social