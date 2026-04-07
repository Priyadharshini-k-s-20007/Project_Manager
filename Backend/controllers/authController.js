const jwt = require('jsonwebtoken');

// Hardcoded admin credentials (no signup needed)
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123',
  role: 'admin',
};

// @desc    Login user (Admin or Employee)
// @route   POST /api/login
const login = async (req, res) => {
  try {
    const { username, password, role } = req.body;

    if (role === 'admin') {
      if (
        username === ADMIN_CREDENTIALS.username &&
        password === ADMIN_CREDENTIALS.password
      ) {
        const token = jwt.sign(
          { id: 'admin', username, role: 'admin' },
          process.env.JWT_SECRET,
          { expiresIn: '7d' }
        );
        return res.json({
          token,
          user: { id: 'admin', username, role: 'admin' },
        });
      }
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    if (role === 'employee') {
      const Employee = require('../models/Employee');
      const employee = await Employee.findOne({ name: username });
      if (!employee) {
        return res.status(401).json({ message: 'Employee not found' });
      }
      const token = jwt.sign(
        { id: employee._id, username: employee.name, role: 'employee' },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );
      return res.json({
        token,
        user: { id: employee._id, username: employee.name, role: 'employee' },
      });
    }

    return res.status(400).json({ message: 'Invalid role' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { login };
