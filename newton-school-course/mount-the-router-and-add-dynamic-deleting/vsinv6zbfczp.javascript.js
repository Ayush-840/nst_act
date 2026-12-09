// ─── src/index.js ───
const express = require('express');
const devicesRouter = require('../routes/devices.router');
const app = express();

app.use(express.json());
app.use('/api/devices', devicesRouter);

module.exports = app;

// ─── .env ───
PORT=3000

// ─── .gitignore ───
node_modules
package-lock.json
core
core.*
*.core


// ─── README.md ───
# Base playground for Node 20 Assignment Question ( Code server ) boilerplate

// ─── nodemon.json ───
{
    "watch": ["src/"],
    "legacyWatch": true
}

// ─── package.json ───
{
  "name": "node-20",
  "version": "1.0.0",
  "main": "src/index.js",
  "scripts": {
    "test": "mocha '__tests__/*.js' --reporter mochawesome --recursive  --timeout 1000 --exit",
    "start": "node src/index.js",
    "dev": "nodemon src/index.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "description": "",
  "dependencies": {
    "dotenv": "^16.4.5",
    "express": "^4.19.2"
  },
  "devDependencies": {
    "nodemon": "^3.1.4"
  }
}

// ─── routes/devices.router.js ───
const express = require('express');
const devicesRouter = express.Router();

const devices = [
  { id: '1', name: 'Thermostat', status: 'online' },
  { id: '2', name: 'Smart Bulb', status: 'offline' },
  { id: '3', name: 'Security Camera', status: 'online' }
];

devicesRouter.get('/', (req, res) => {
  res.status(200).json(devices);
});

devicesRouter.delete('/:id', (req, res) => {
  const { id } = req.params;
  res.status(200).json({
    message: `Device ${id} deleted`,
    deletedId: id
  });
});

module.exports = devicesRouter;