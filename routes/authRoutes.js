const express = require('express');
const router = express.Router();
const {
  registerController,
  loginController,
  getMeController,
  forgotPasswordController,
  resetPasswordController
} = require('../controllers/authController');
const {
  registerValidation,
  loginValidation,
  forgotPasswordValidation,
  resetPasswordValidation
} = require('../validators/authValidators');
const { protect } = require('../middleware/auth');

// Public routes
router.post('/register', registerValidation, registerController);
router.post('/login', loginValidation, loginController);
router.post('/forgotpassword', forgotPasswordValidation, forgotPasswordController);
router.put('/resetpassword/:resettoken', resetPasswordValidation, resetPasswordController);

// Private routes
router.get('/dashboard', protect, getMeController);

module.exports = router;