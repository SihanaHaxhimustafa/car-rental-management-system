
const express = require('express');

// Krijojmë router-in.
const router = express.Router();

// Importojmë funksionet nga authController.
const authController = require('../controllers/authController');

// Shfaq faqen Login.
router.get('/login', authController.showLogin);

// Shfaq faqen Register.
router.get('/register', authController.showRegister);

// Dërgon të dhënat për regjistrim.
router.post('/register', authController.registerUser);

// Dërgon të dhënat për Login.
router.post('/login', authController.loginUser);

// Dalja nga llogaria.
router.get('/logout', authController.logoutUser);

// Eksportojmë router-in.
module.exports = router;
