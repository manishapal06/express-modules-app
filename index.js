// Import necessary modules
const express = require('express');
const os = require('os');
const dns = require('dns');
const readFileData = require('./read'); // importing our custom module

// Initialize the app
const app = express();

// Define the port
const PORT = 3000;

// ---------------- ROUTES ----------------

// Test route
app.get('/test', (req, res) => {
  res.send('Test route is working!');
});

// Route to read file using fs module
app.get('/readfile', (req, res) => {
  readFileData((data) => {
    res.send(data);
  });
});

// Route to get system details using os module
app.get('/systemdetails', (req, res) => {
  const details = {
    platform: os.platform(),
    totalMemory: `${(os.totalmem() / (1024 ** 3)).toFixed(2)} GB`,
    freeMemory: `${(os.freemem() / (1024 ** 3)).toFixed(2)} GB`,
    cpuModel: os.cpus()[0].model,
    cpuCores: os.cpus().length, // bonus task
  };

  res.json(details);
});

// Route to get IP address of masaischool.com using dns module
app.get('/getip', (req, res) => {
  dns.lookup('masaischool.com', (err, address, family) => {
    if (err) {
      res.status(500).send('DNS lookup failed!');
    } else {
      res.json({
        hostname: 'masaischool.com',
        ipAddress: address,
        type: family === 4 ? 'IPv4' : 'IPv6',
      });
    }
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
