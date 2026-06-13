const fs = require('fs');
const path = require('path');

function getFilePath(fileName) {
  return path.join(__dirname, '..', 'data', fileName);
}

function readData(fileName) {
  const filePath = getFilePath(fileName);
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}

function writeData(fileName, data) {
  const filePath = getFilePath(fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function createId(items) {
  if (!items.length) return 1;
  return Math.max(...items.map(item => Number(item.id))) + 1;
}

module.exports = { readData, writeData, createId };
