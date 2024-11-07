// routes/userRoutes.js
const express = require('express');
const serviceController = require('../controllers/serviceController');

const router = express.Router();

router.post('/add',serviceController.createService)
// router.get('/getAll',positionController.getAllOpenPositions)
// router.put('/update/:id',positionController.updateOpenPosition)
// router.delete('/delete/:id',positionController.deletePosition)

module.exports = router