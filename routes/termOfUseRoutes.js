// routes/userRoutes.js
const express = require('express');
const termOfUseController = require('../controllers/termOfUseController');

const router = express.Router();

router.get('/getAll',termOfUseController.getTermsOfUse)
router.put('/update/:id', termOfUseController.updateTermOfUse);

module.exports = router