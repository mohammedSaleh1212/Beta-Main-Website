// routes/userRoutes.js
const express = require('express');
const socialLinksController = require('../controllers/socialLinksController');

const router = express.Router();

router.get('/getAll',socialLinksController.getSocialMediaLinks)
router.put('/update/:id', socialLinksController.updateSocialMediaLink);

module.exports = router