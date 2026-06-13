const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  deleteUser
} = require('../controllers/userController');
const { validateUser } = require('../middleware/validateMiddleware');

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', validateUser, createUser);
router.delete('/:id', deleteUser);

module.exports = router;
