const express = require('express');
const router = express.Router();
const ReportsController = require('../controllers/reportsController');

const reportsController = new ReportsController();

// Route to submit a new vehicle report
router.post('/reports', reportsController.createReport);

// Route to get all vehicle reports
router.get('/reports', reportsController.getAllReports);

module.exports = router;