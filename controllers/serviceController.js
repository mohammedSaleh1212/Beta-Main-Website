const Joi = require('joi')
const serviceModel = require('../models/serviceModel')


exports.createService = async(req,res) => {
    const service = req.body
    const { error } = validateService(service) 
    if(error) return res.status(400).send(error.details[0].message)
    try {

           // Call the model function to add the service and icons
           const result = await serviceModel.create(service);

           if (result.success) {
               return res.status(201).json({
                   success: true,
                   message: result.message,
                   serviceId: result.serviceId
               });
           } else {
               return res.status(500).json({
                   success: false,
                   message: result.message,
                   error: result.error
               });
           }
    }
    catch(err) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while creating the service',
            error: err.message
        });
    }
}
exports.getServices = async(req,res) => {
    try {
        const services = await serviceModel.getAll();

        return res.status(200).json({
            success: true,
            data: services
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching services',
            error: err.message
        });
    }
}
exports.updateService = async(req,res) => {
    const serviceId = req.params.id;  // Assuming the service ID is in the URL
    const updateData = req.body

    // Validate the incoming request data
    const { error } = validateUpdateService(updateData)
    if(error) return res.status(400).send(error.details[0].message)


    try {
        // Call the model function to update the service
        const result = await serviceModel.update(serviceId, updateData);

        return res.status(200).json({
            success: true,
            message: result.message
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while updating the service',
            error: err.message
        });
    }
}
 exports.deleteService = async(req, res) =>{
    const serviceId = req.params.id;  // Assuming the service ID is in the URL

    try {
        // Call the model function to delete the service
        const result = await serviceModel.delete(serviceId);

        return res.status(200).json({
            success: true,
            message: result.message
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'An error occurred while deleting the service',
            error: err.message
        });
    }
}

function validateService(service){

    const serviceSchema = Joi.object({
        en_title: Joi.string().max(255).required(),
        ar_title: Joi.string().max(255).required(),
        en_description: Joi.string().optional(),
        ar_description: Joi.string().optional(),
        icons: Joi.array().items(Joi.object({
            icon_name: Joi.string().required(),
            en_title: Joi.string().max(255).required(),
            ar_title: Joi.string().max(255).required()
        })).required()
    });
    return serviceSchema.validate(service)
}
function validateUpdateService(updateData){

// Schema for validating the update request
const serviceUpdateSchema = Joi.object({
    en_title: Joi.string().max(255).optional(),
    ar_title: Joi.string().max(255).optional(),
    en_description: Joi.string().optional(),
    ar_description: Joi.string().optional(),
    icons: Joi.array().items(Joi.object({
        icon_name: Joi.string().required(),
        en_title: Joi.string().max(255).required(),
        ar_title: Joi.string().max(255).required()
    })).optional()
});
    return serviceUpdateSchema.validate(updateData)
}
