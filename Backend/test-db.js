const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

console.log('Testing connection to:', process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)
  .then((conn) => {
    console.log(`SUCCESS: Connected to host ${conn.connection.host}`);
    process.exit(0);
  })
  .catch((err) => {
    console.error('FAILURE: Connection error occurred:');
    console.error(err);
    process.exit(1);
  });
