// routes/userRoutes.js
const express = require('express');
const serviceController = require('../controllers/serviceController');

const router = express.Router();

router.post('/add',serviceController.createService)
router.get('/getAll',serviceController.getServices)
router.put('/update/:id',serviceController.updateService)
router.delete('/delete/:id',serviceController.deleteService)

module.exports = router