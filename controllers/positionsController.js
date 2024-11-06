const openPositionsModel = require('../models/positionsModel');

exports.createOpenPosition = async (req, res) => {
    console.log('here')
    try {
        // Directly pass the request body to the model without destructuring
        const positionData = req.body;

        // Validate required fields (you can still check them without destructuring)
        if (!positionData.en_title || !positionData.ar_title) {
            return res.status(400).json({ message: 'Both English and Arabic titles are required' });
        }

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
        const {
            en_title, en_description, en_department, en_location, en_type, 
            en_responsibilities, en_qualifications, en_preferredSkills,
            ar_title, ar_description, ar_department, ar_location, ar_type, 
            ar_responsibilities, ar_qualifications, ar_preferredSkills 
        } = req.body;

        // Call the model function to update the open position with only the provided data
        const result = await openPositionsModel.update(id,updateData);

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
