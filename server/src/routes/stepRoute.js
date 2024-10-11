// routes/stepRoutes.js

const express = require('express');
const router = express.Router();
const { receiveData } = require('../controllers/controller');


router.post('/receive-data', receiveData);

module.exports = router;
