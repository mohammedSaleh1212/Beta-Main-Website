// const db = require('../config/db')
const socialMediaModel = require('../models/socialLinksModel')

// Function to create a new social media link
exports.getSocialMediaLinks = async (req, res) => {
    try {
        const results = await socialMediaModel.getAll()
        if (results.length === 0) return res.status(404).json({ message: 'no social links found' })
        return res.json({
            message: 'Social media links retrieved successfully',
            data: results
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve social media links', error });
    }
}


// // Function to update an existing social media link

// exports.updateSocialMediaLink = async (req, res) => {
//     try {
//         const { id } = req.params; // Get the ID from the request parameters
//         const { platform_name, profile_url } = req.body; // Get the new data from the request body

//         // Check if at least one field is provided for update
//         if (!platform_name && !profile_url) {
//             return res.status(400).json({ message: 'At least one field (platform_name or profile_url) is required for update' });
//         }

//         // Construct the SQL query dynamically based on provided fields
//         let sql = 'UPDATE social_media_links SET ';
//         const fields = [];
//         const values = [];

//         if (platform_name) {
//             fields.push('platform_name = ?');
//             values.push(platform_name);
//         }
//         if (profile_url) {
//             fields.push('profile_url = ?');
//             values.push(profile_url);
//         }

//         sql += fields.join(', ') + ' WHERE id = ?';
//         values.push(id);

//         // Execute the query using async/await
//         const [result] = await db.query(sql, values);

//         if (result.affectedRows === 0) {
//             return res.status(404).json({ message: 'Social media link not found' });
//         }

//         res.json({
//             message: 'Social media link updated successfully',
//             data: { id, platform_name, profile_url }
//         });
//     } catch (error) {
//         if (error.code === 'ER_DUP_ENTRY') {
//             return res.status(409).json({ message: 'This platform name already exists' });
//         }
//         console.error(error.message);
//         res.status(500).send('Internal server error');
//     }
// };
exports.updateSocialMediaLink = async (req, res) => {
    try {
        const { id } = req.params; // Get the ID from the request parameters
        const { platform_name, profile_url } = req.body; // Get the new data from the request body

        // Check if at least one field is provided for update
        if (!platform_name && !profile_url) {
            return res.status(400).json({ message: 'At least one field (platform_name or profile_url) is required for update' });
        }

        // Call the model function to update the social media link
        const result = await socialMediaModel.update(id, platform_name, profile_url);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Social media link not found' });
        }

        // Send success response
        res.json({
            message: 'Social media link updated successfully',
            data: { id, platform_name, profile_url }
        });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'This platform name already exists' });
        }
        console.error(error.message);  // Log error for debugging
        res.status(500).send('Internal server error');
    }
};


// exports.createSocialMediaLink = (req, res) => {
//     const { platform_name, profile_url } = req.body;

//     // Check if required fields are provided
//     if (!platform_name || !profile_url) {
//         return res.status(400).json({ message: 'Platform name and profile URL are required' });
//     }

//     // SQL query to insert a new social media link
//     const sql = `INSERT INTO social_media_links (platform_name, profile_url) VALUES (?, ?)`;

//     // Execute the query
//     db.query(sql, [platform_name, profile_url], (error, result) => {
//         if (error) {
//             if (error.code === 'ER_DUP_ENTRY') {
//                 return res.status(409).json({ message: 'This platform name already exists' });
//             }
//             return res.status(500).json({ message: 'Failed to create social media link', error });
//         }

//         res.status(201).json({
//             message: 'Social media link created successfully',
//             data: {
//                 id: result.insertId,
//                 platform_name,
//                 profile_url
//             }
//         });
//     });
// };
