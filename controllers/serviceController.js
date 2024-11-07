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

function validateService(service){

    const serviceSchema = Joi.object({
        en_title: Joi.string().max(255).required(),
        ar_title: Joi.string().max(255).required(),
        en_description: Joi.string().optional(),
        ar_description: Joi.string().optional(),
        icons: Joi.array().items(Joi.object({
            iconName: Joi.string().required(),
            en_title: Joi.string().max(255).required(),
            ar_title: Joi.string().max(255).required()
        })).required()
    });
    return serviceSchema.validate(service)
}
