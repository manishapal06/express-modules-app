// Import fs module
const fs = require('fs');

// Exported function to read file content
function readFileData(callback) {
  fs.readFile('Data.txt', 'utf-8', (err, data) => {
    if (err) {
      callback('Error reading file!');
    } else {
      callback(data);
    }
  });
}

// Export the function
module.exports = readFileData;
