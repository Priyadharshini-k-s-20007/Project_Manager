const express = require('express');
const router = express.Router();
const {
  getEmployees,
  createEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');
const { protect, adminOnly } = require('../middleware/auth');

router
  .route('/')
  .get(protect, getEmployees)
  .post(protect, adminOnly, createEmployee);

router.route('/:id').delete(protect, adminOnly, deleteEmployee);

module.exports = router;
