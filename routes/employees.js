const express = require('express');
const Employee = require('../models/Employee');
const auth = require('../middleware/auth');
const router = express.Router();

// 👥 Get all employees
router.get('/', auth, async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

// ➕ Add new employee
router.post('/', auth, async (req, res) => {
  const newEmp = new Employee(req.body);
  const saved = await newEmp.save();
  res.json(saved);
});

// ✏️ Update employee
router.put('/:id', auth, async (req, res) => {
  const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// ❌ Delete employee
router.delete('/:id', auth, async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Employee deleted' });
});

module.exports = router;
