const Joi = require('joi')
const db = require('../config/db')
const iconModel = require('../models/serviceIconModel')
const serviceModel = require('../models/serviceModel')


exports.createService = async (req, res) => {
    const service = req.body
    const { error } = validateService(service)
    if (error) return res.status(400).send(error.details[0].message)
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
    catch (error) {
        console.log(error.message)
        return res.status(500).json({
            success: false,
            message: 'An error occurred while creating the service',
        });
    }
}
exports.getServices = async (req, res) => {
    try {
 
        const services = await serviceModel.getAll();

        return res.status(200).json({
            success: true,
            data: services
        });
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({
            success: false,
            message: 'An error occurred while fetching services'
        });
    }
}
exports.updateService = async (req, res) => {
    const serviceId = req.params.id;  // Assuming the service ID is in the URL
    const updateData = req.body
    const serviceFields = {
        en_title: updateData.en_title,
        ar_title: updateData.ar_title,
        en_description: updateData.en_description,
        ar_description: updateData.ar_description
    };

    const { error } = validateUpdateService(updateData)
    if (error) return res.status(400).send(error.details[0].message)
    let connection

    try {
        connection = await db.getConnection()
        await connection.beginTransaction()


        const serviceUpdateData = {};
        for (let key in serviceFields) {
            if (serviceFields[key]) {
                serviceUpdateData[key] = serviceFields[key];
            }
        }
        console.log(Object.keys(serviceUpdateData))

        if (Object.keys(serviceUpdateData).length > 0) {
            await serviceModel.update(connection, serviceId, serviceUpdateData);
        }

        // Delete icons if any icon IDs are provided
        if (updateData.delete_icon_ids && updateData.delete_icon_ids.length > 0) {
            await iconModel.deleteIcons(connection, serviceId, updateData.delete_icon_ids);
        }
        if (updateData.new_icons && updateData.new_icons.length > 0) {
            await iconModel.addIcons(connection, serviceId, updateData.new_icons);
        }

        // Update icons if any icon updates are provided
        if (updateData.icons_to_update && updateData.icons_to_update.length > 0) {
            await iconModel.updateIcons(connection, serviceId, updateData.icons_to_update);
        }
        await connection.commit()
        return res.status(200).json({
            success: true,
            message: 'service updated successfully'
        });
    } catch (error) {
        // Rollback transaction if any error occurs
        await connection.rollback();
        console.log(error.message)
        return res.status(500).json({
            success: false,
            message: 'An error occurred while updating the service'
        });
    }
    finally {
        connection.release();
    }
}
exports.deleteService = async (req, res) => {
    const serviceId = req.params.id;  // Assuming the service ID is in the URL

    try {
        // Call the model function to delete the service
        const result = await serviceModel.delete(serviceId);

        return res.status(200).json({
            success: true,
            message: result.message
        });
    } catch (error) {
        console.log(error.message)

        return res.status(500).json({
            success: false,
            message: 'An error occurred while deleting the service'
        });
    }
}

function validateService(service) {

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
function validateUpdateService(updateData) {


    const serviceUpdateSchema = Joi.object({
        en_title: Joi.string().max(255).optional(),
        ar_title: Joi.string().max(255).optional(),
        en_description: Joi.string().optional(),
        ar_description: Joi.string().optional(),
        delete_icon_ids: Joi.array().items(Joi.number().integer()).optional(),
        new_icons: Joi.array().items(Joi.object({
            icon_name: Joi.string().required(),
            en_title: Joi.string().max(255).required(),
            ar_title: Joi.string().max(255).required()
        })).optional(),
        icons_to_update: Joi.array().items(Joi.object({
            icon_id: Joi.number().integer().required(),
            icon_name: Joi.string().optional(),
            ar_title: Joi.string().max(255).optional(),
            en_title: Joi.string().max(255).optional(),

        })).optional()
    });
    return serviceUpdateSchema.validate(updateData)
}
