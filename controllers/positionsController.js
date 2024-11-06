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
