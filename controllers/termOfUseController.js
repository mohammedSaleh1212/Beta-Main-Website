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
 exports.updateTerms = async (req, res) => {
    const { en_content, ar_content } = req.body;
    console.log(ar_content)
    console.log(en_content)
    const termsId = 1; // Assuming you're updating a single record

    try {
               // Dynamically build the update fields based on provided data
               let fieldsToUpdate = {};
               if (en_content) fieldsToUpdate.en_content = en_content;
               if (ar_content) fieldsToUpdate.ar_content = ar_content;
               console.log(fieldsToUpdate)
       
               // Call the model to update the terms in the database
               const result = await termsOfUseModel.updateTerms(termsId, fieldsToUpdate);
               
           
       
               if (result.affectedRows > 0) {
                   res.json({
                       message: "Terms updated successfully",
                       data: fieldsToUpdate
                   });
               } else {
                   res.status(400).json({
                       message: "No changes were made or terms not found"
                   });
               }
       
    } catch (error) {
        res.status(500).json({
            message: "Failed to update terms of use",
            error: error.message
        });
    }
};