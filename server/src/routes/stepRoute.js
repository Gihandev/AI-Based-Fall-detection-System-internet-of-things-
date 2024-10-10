// routes/stepRoutes.js

const express = require('express');
const router = express.Router();
const stepController = require('../controllers/stepController');

// Define the route for receiving data
router.post('/receive-data', stepController.receiveData);

module.exports = router;
