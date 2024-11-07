// routes/userRoutes.js
const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

// إضافة مستخدم جديد
router.post('/register', userController.addUser);
router.post('/login', userController.loginWithUsername);
module.exports = router