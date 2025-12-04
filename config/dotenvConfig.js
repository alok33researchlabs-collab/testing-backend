const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Validate required environment variables
const requiredEnvVars = [
  'MONGODB_URI',
  'JWT_SECRET',
  'JWT_EXPIRE'
];

requiredEnvVars.forEach((varName) => {
  if (!process.env[varName]) {
    console.error(`ERROR: ${varName} is not defined in .env file`);
    process.exit(1);
  }
});

console.log('✓ Environment variables loaded successfully');

module.exports = process.env;