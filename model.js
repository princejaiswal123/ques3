const fs = require('fs')
  const path = './db.json'
exports.read = () => JSON.parse(fs.readFileSync(path, 'utf-8'));
  exports.write = (data) => fs.writeFileSync(path, JSON.stringify(data, null, 2))