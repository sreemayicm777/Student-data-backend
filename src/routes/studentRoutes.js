const express = require('express');
const router = express.Router();
const { getStudentDetails } = require('../controllers/studentController');

// Route: /read-file
router.get('/read-file', getStudentDetails);

module.exports = router;
