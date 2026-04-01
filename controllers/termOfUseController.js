const termsOfUseModel = require('../models/termOfUseModel')
const Joi = require('joi')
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
    const updateData = req.body
    const { en_content, ar_content } = updateData;
 
    const termsId = 1; // Assuming you're updating a single record
    const { error } = validateUpdateTerm(updateData)
    if(error) return res.status(400).send(error.details[0].message)

    try {
               // Dynamically build the update fields based on provided data
               let fieldsToUpdate = {};
               if (en_content) fieldsToUpdate.en_content = en_content;
               if (ar_content) fieldsToUpdate.ar_content = ar_content;
       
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
function validateUpdateTerm(updateData) {

    const updateTermsOfUseSchema = Joi.object({
        en_content: Joi.string().optional(),
        ar_content: Joi.string().optional()
    }).or('en_content', 'ar_content')
      .messages({
          'object.missing': 'At least one field must be provided for update.'
      });
      return updateTermsOfUseSchema.validate(updateData)
}