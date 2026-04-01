// routes/userRoutes.js
const express = require('express');
const socialLinksController = require('../controllers/socialLinksController');

const router = express.Router();

router.get('/getAll',socialLinksController.getSocialMediaLinks)
router.put('/update/:id', socialLinksController.updateSocialMediaLink);
router.post('/create', socialLinksController.createSocialLink);
router.delete('/delete/:id', socialLinksController.deleteSocialMediaLink);

module.exports = router