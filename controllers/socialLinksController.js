const socialMediaModel = require('../models/socialLinksModel')
const Joi = require('joi')



exports.createSocialLink = async(req,res) => {
    const socialLink = req.body
    const { error } = validateSocialLink(socialLink)
    if(error) return res.status(400).send(error.details[0].message)

    try {
        const result = await socialMediaModel.create(socialLink)
        return res.status(201).json({
            success: true,
            message: 'Social media link created successfully',
            socialLinkId: result.socialLinkId
        });

    }
    catch(error) {
        console.error('Error creating social media link:', error);
        res.status(500).send('an error occured whole creating the social link')
    }
}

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
        const { id } = req.params;
        const updateData = req.body;
        const { ar_title, en_title, icon_name, href } = updateData;

        // Validate the input data
        const { error } = validatUpdateSocialLink(updateData);
        if (error) return res.status(400).send(error.details[0].message);

        // Call the model function to update the social media link
        await socialMediaModel.update(id, ar_title, en_title, icon_name, href);

        // Send success response
        res.json({
            message: 'Social media link updated successfully',
            data: { id, ar_title, en_title, icon_name, href }
        });
    } catch (error) {
        if (error.message === 'No fields provided for update') {
            return res.status(400).json({ message: error.message });
        }
        if (error.message === 'Social media link not found') {
            return res.status(404).json({ message: error.message });
        }
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'This platform name already exists' });
        }
        console.error(error.message);
        res.status(500).send('Internal server error');
    }
};

exports.deleteSocialMediaLink = async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({
            success: false,
            message: 'Social media link ID is required'
        });
    }

    try {
        await socialMediaModel.deleteSocialMediaLink(id);
        return res.status(200).json({
            success: true,
            message: 'Social media link deleted successfully'
        });
    } catch (err) {
        if (err.message === 'Social media link not found') {
            return res.status(404).json({
                success: false,
                message: err.message
            });
        }
        console.error('Error deleting social media link:', err);
        return res.status(500).json({
            success: false,
            message: 'An error occurred while deleting the social media link'
        });
    }
};
function validateSocialLink(socialLink) {
    const schema = Joi.object({
        ar_title: Joi.string().max(255).required(),
        en_title: Joi.string().max(255).required(),
        icon_name: Joi.string().max(100).required(),
        href: Joi.string().uri().max(255).required()
    })
 
    return schema.validate(socialLink)
}
function validatUpdateSocialLink(updateData) {
    const updateSocialMediaLinkSchema = Joi.object({
        ar_title: Joi.string().max(255).optional(),
        en_title: Joi.string().max(255).optional(),
        icon_name: Joi.string().max(100).optional(),
        href: Joi.string().uri().max(255).optional()
    }).or('ar_title', 'en_title', 'icon_name', 'href')
        .messages({
            'object.missing': 'At least one field must be provided for update.'
        });
    return updateSocialMediaLinkSchema.validate(updateData)
}



