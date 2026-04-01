const db = require('../config/db');  // Assuming db.js handles the connection

const Social = {
    // Get all social media links
    getAll: async () => {
        try {
            const [results] = await db.query('SELECT * FROM social_media_links');
            return results;  // Returns an array of social media links
        } catch (error) {
            throw new Error(`Database error: ${error.message}`); // Propagate error to be handled by controller
        }
    },

    // Update a social media link by ID
    // Update a social media link by ID
update : async (id, ar_title, en_title, icon_name, href) => {
    // Construct the SQL query dynamically based on provided fields
    let sql = 'UPDATE social_media_links SET ';
    const fields = [];
    const values = [];

    // Only include fields that were passed in the request body
    if (ar_title) {
        fields.push('ar_title = ?');
        values.push(ar_title);
    }
    if (en_title) {
        fields.push('en_title = ?');
        values.push(en_title);
    }
    if (icon_name) {
        fields.push('icon_name = ?');
        values.push(icon_name);
    }
    if (href) {
        fields.push('href = ?');
        values.push(href);
    }

    // If no fields were provided, throw an error
    if (fields.length === 0) {
        throw new Error('No fields provided for update');
    }

    // Add the ID condition for the WHERE clause
    sql += fields.join(', ') + ' WHERE id = ?';
    values.push(id);

    // Execute the query and check if any rows were affected
    const [result] = await db.query(sql, values);
    if (result.affectedRows === 0) {
        throw new Error('Social media link not found');
    }

    return result;
},


    // Create a new social media link
    create: async (socialLink) => {
        const { ar_title, en_title, icon_name, href } = socialLink;
        const sql = `
            INSERT INTO social_media_links (ar_title, en_title, icon_name, href)
            VALUES (?, ?, ?, ?)
        `;
        const [result] = await db.execute(sql, [ar_title, en_title, icon_name, href]);
        return {
            success: true,
            socialLinkId: result.insertId
        };
    },
    deleteSocialMediaLink: async (id) => {
        const sql = `
        DELETE FROM social_media_links WHERE id = ?
    `;
        const [result] = await db.execute(sql, [id]);
        if (result.affectedRows === 0) {
            throw new Error('Social media link not found');
        }
        return {
            success: true
        };
    }
}

module.exports = Social;
