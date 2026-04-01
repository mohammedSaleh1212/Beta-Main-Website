// routes/userRoutes.js
const express = require('express');
const policyController = require('../controllers/policyController');

const router = express.Router();

router.get('/getAll',policyController.getPolicies)
router.put('/update', policyController.updatePolicy);

module.exports = router