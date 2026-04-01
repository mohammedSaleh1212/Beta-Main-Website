const openPositionsModel = require('../models/positionsModel');
const Joi = require('joi')

exports.createOpenPosition = async (req, res) => {
    try {
        // Directly pass the request body to the model without destructuring
        const positionData = req.body;

        const { error } = validateOpenPosition(positionData)
        if (error) return res.status(400).send(error.details[0].message)

        // Call the model function to insert the open position into the database
        const result = await openPositionsModel.create(positionData);

        // If insert is successful, send success response
        res.status(201).json({
            message: 'Open position created successfully',
            data: result
        });
    } catch (error) {
        console.error(error.message); // Log error for debugging
        res.status(500).json({ message: 'Failed to create open position', error: error.message });
    }
};
exports.getAllOpenPositions = async (req, res) => {
    try {
        // Call the model function to get all open positions
        const positions = await openPositionsModel.getAll();

        if (positions.length === 0) {
            return res.status(404).json({ message: 'No open positions found' });
        }

        // Send the successful response with the positions data
        res.json({
            message: 'Open positions retrieved successfully',
            data: positions
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to retrieve open positions', error: error.message });
    }
};
exports.updateOpenPosition = async (req, res) => {
    try {
        const { id } = req.params; // Get the ID of the position from the URL
        const updateData = req.body
        const { error } = validateUpdatePositionData(updateData)
        if(error) return res.status(400).send(error.details[0].message)
        const {
            en_title, en_description, en_department, en_location, en_type,
            en_responsibilities, en_qualifications, en_preferredSkills,
            ar_title, ar_description, ar_department, ar_location, ar_type,
            ar_responsibilities, ar_qualifications, ar_preferredSkills
        } = req.body;

        // Call the model function to update the open position with only the provided data
        const result = await openPositionsModel.update(id, updateData);

        // If no rows were affected, return an error
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Open position not found' });
        }

        // Send success response with the updated position data
        res.json({
            message: 'Open position updated successfully',
            data: {
                id,
                en_title, en_description, en_department, en_location, en_type,
                en_responsibilities, en_qualifications, en_preferredSkills,
                ar_title, ar_description, ar_department, ar_location, ar_type,
                ar_responsibilities, ar_qualifications, ar_preferredSkills
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to update open position', error: error.message });
    }
};
exports.deletePosition = async (req, res) => {
    try {
        const { id } = req.params; // Get the ID from the request parameters

        // Call the model's delete function
        const result = await openPositionsModel.delete(id);

        // If no rows were affected, the position was not found
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Open position not found' });
        }

        // Successfully deleted the position
        res.json({
            message: 'Open position deleted successfully',
            data: { id }
        });

    } catch (error) {
        console.error('Error deleting position:', error.message);
        res.status(500).json({ message: 'Failed to delete open position', error: error.message });
    }
}
function validateOpenPosition(openPosition) {
    const openPositionSchema = Joi.object({
        en_title: Joi.string()
            .max(255)
            .required(),

        en_description: Joi.string().optional(),

        en_department: Joi.string().max(255).optional(),
        en_location: Joi.string().max(255).optional(),
        en_type: Joi.string().max(100).optional(),

        en_responsibilities: Joi.string().optional(),
        en_qualifications: Joi.string().optional(),
        en_preferredSkills: Joi.string().optional(),

        ar_title: Joi.string()
            .max(255)
            .required(),

        ar_description: Joi.string().optional(),

        ar_department: Joi.string().max(255).optional(),
        ar_location: Joi.string().max(255).optional(),
        ar_type: Joi.string().max(100).optional(),

        ar_responsibilities: Joi.string().optional(),
        ar_qualifications: Joi.string().optional(),
        ar_preferredSkills: Joi.string().optional()
    });
    return openPositionSchema.validate(openPosition)
}
function validateUpdatePositionData(updateData) {
    const updateOpenPositionSchema = Joi.object({
        en_title: Joi.string().max(255).optional(),
    
        en_description: Joi.string().optional(),
    
        en_department: Joi.string().max(255).optional(),
        en_location: Joi.string().max(255).optional(),
        en_type: Joi.string().max(100).optional(),
    
        en_responsibilities: Joi.string().optional(),
        en_qualifications: Joi.string().optional(),
        en_preferredSkills: Joi.string().optional(),
    
        ar_title: Joi.string().max(255).optional(),
    
        ar_description: Joi.string().optional(),
    
        ar_department: Joi.string().max(255).optional(),
        ar_location: Joi.string().max(255).optional(),
        ar_type: Joi.string().max(100).optional(),
    
        ar_responsibilities: Joi.string().optional(),
        ar_qualifications: Joi.string().optional(),
        ar_preferredSkills: Joi.string().optional()
    }).or(
        'en_title', 'en_description', 'en_department', 'en_location', 'en_type',
        'en_responsibilities', 'en_qualifications', 'en_preferredSkills',
        'ar_title', 'ar_description', 'ar_department', 'ar_location', 'ar_type',
        'ar_responsibilities', 'ar_qualifications', 'ar_preferredSkills'
    ).messages({
        'object.missing': 'At least one field must be provided for update.'
    });
    return updateOpenPositionSchema.validate(updateData)

}
