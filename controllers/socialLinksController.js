const socialMediaModel = require('../models/socialLinksModel')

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


exports.updateSocialMediaLink = async (req, res) => {
    try {
        const { id } = req.params; // Get the ID from the request parameters
        const { ar_title, en_title, icon_name, href } = req.body; // Get the new data from the request body

        // Check if at least one field is provided for update
        if (!ar_title && !en_title && !icon_name && !href) {
            return res.status(400).json({ message: 'At least one field (ar_title, en_title, icon_name, or href) is required for update' });
        }

        // Call the model function to update the social media link
        const result = await socialMediaModel.update(id, ar_title, en_title, icon_name, href);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Social media link not found' });
        }

        // Send success response
        res.json({
            message: 'Social media link updated successfully',
            data: { id, ar_title, en_title, icon_name, href }
        });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'This platform name already exists' });
        }
        console.error(error.message);  // Log error for debugging
        res.status(500).send('Internal server error');
    }
};



