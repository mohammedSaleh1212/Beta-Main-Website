const policyModel = require('../models/policyModel')
const Joi = require('joi')
exports.getPolicies = async (req, res) => {
    try {
        const policy = await policyModel.getAll();
        if (!policy) {
            return res.status(404).json({ message: 'No privacy policies found' });
        }
        res.json({
            message: 'Terms of use retrieved successfully',
            data: policy
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve terms of use', error: error.message });
    }
};
 exports.updatePolicy = async (req, res) => {
    const updateData = req.body
    const { error } = validateUpdatePolicy(updateData)
    if(error) return res.status(400).send(error.details[0].message)
    const { en_content, ar_content } = req.body;
 
    const termsId = 1; // Assuming you're updating a single record

    try {
               // Dynamically build the update fields based on provided data
               let fieldsToUpdate = {};
               if (en_content) fieldsToUpdate.en_content = en_content;
               if (ar_content) fieldsToUpdate.ar_content = ar_content;
       
               // Call the model to update the terms in the database
               const result = await policyModel.update(termsId, fieldsToUpdate);
               
           
       
               if (result.affectedRows > 0) {
                   res.json({
                       message: "privacy and policy updated successfully",
                       data: fieldsToUpdate
                   });
               } else {
                   res.status(400).json({
                       message: "No changes were made or policies not found"
                   });
               }
       
    } catch (error) {
        res.status(500).json({
            message: "Failed to update policies",
            error: error.message
        });
    }
};

function validateUpdatePolicy(updateData) {

    const updatePolicySchema = Joi.object({
        en_content: Joi.string().optional(),
        ar_content: Joi.string().optional()
    }).or('en_content', 'ar_content')
      .messages({
          'object.missing': 'At least one field must be provided for update.'
      });
      return updatePolicySchema.validate(updateData)
}