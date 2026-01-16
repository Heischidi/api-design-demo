const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const validate = require('../middleware/validate');
const { loginSchema } = require('../validations/auth.schema');

router.post('/login', validate(loginSchema), authController.login);

module.exports = router;
