// routes/userRoutes.js
const express = require('express');
const positionController = require('../controllers/positionsController');

const router = express.Router();

router.post('/add',positionController.createOpenPosition)
router.get('/getAll',positionController.getAllOpenPositions)
router.put('/update/:id',positionController.updateOpenPosition)

module.exports = router