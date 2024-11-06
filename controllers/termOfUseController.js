const termsOfUseModel = require('../models/termOfUseModel')
exports.getTermsOfUse = async (req, res) => {
    try {
        const terms = await termsOfUseModel.getAll();
        if (terms.length === 0) {
            return res.status(404).json({ message: 'No terms of use found' });
        }
        res.json({
            message: 'Terms of use retrieved successfully',
            data: terms
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve terms of use', error: error.message });
    }
};
exports.updateTermOfUse = async (req, res) => {
    try {
        const { id } = req.params;
        const { en_content, ar_content } = req.body;

        // Validate input
        if (!en_content && !ar_content) {
            return res.status(400).json({ message: 'Either English or Arabic content are required' });
        }

        const result = await termsOfUseModel.updateTerm(id, en_content, ar_content);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Term of use not found' });
        }

        res.json({
            message: 'Term of use updated successfully',
            data: { id, en_content, ar_content }
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update term of use', error: error.message });
    }
};