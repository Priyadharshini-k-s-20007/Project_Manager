const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Employee = require('./models/Employee');
dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const existing = await Employee.findOne({ name: 'Test User' });
    if (!existing) {
      await Employee.create({ name: 'Test User', role: 'employee' });
      console.log('SUCCESS: Created test employee "Test User"');
    } else {
      console.log('INFO: Test employee already exists');
    }
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
