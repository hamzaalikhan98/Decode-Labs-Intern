const { readData, writeData, createId } = require('../utils/fileDB');
const FILE_NAME = 'users.json';

function getAllUsers(req, res) {
  const users = readData(FILE_NAME);
  res.status(200).json({ success: true, count: users.length, data: users });
}

function getUserById(req, res) {
  const users = readData(FILE_NAME);
  const user = users.find(item => item.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  res.status(200).json({ success: true, data: user });
}

function createUser(req, res) {
  const users = readData(FILE_NAME);
  const emailExists = users.some(user => user.email.toLowerCase() === req.body.email.toLowerCase());

  if (emailExists) {
    return res.status(409).json({ success: false, message: 'Email already exists' });
  }

  const newUser = {
    id: createId(users),
    name: req.body.name,
    email: req.body.email,
    role: req.body.role || 'customer'
  };

  users.push(newUser);
  writeData(FILE_NAME, users);

  res.status(201).json({ success: true, message: 'User created successfully', data: newUser });
}

function deleteUser(req, res) {
  const users = readData(FILE_NAME);
  const user = users.find(item => item.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  const updatedUsers = users.filter(item => item.id !== Number(req.params.id));
  writeData(FILE_NAME, updatedUsers);

  res.status(200).json({ success: true, message: 'User deleted successfully' });
}

module.exports = { getAllUsers, getUserById, createUser, deleteUser };
