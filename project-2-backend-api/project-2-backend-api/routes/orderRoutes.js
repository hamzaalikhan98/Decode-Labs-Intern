const express = require('express');
const router = express.Router();
const {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrderStatus
} = require('../controllers/orderController');
const { validateOrder } = require('../middleware/validateMiddleware');

router.get('/', getAllOrders);
router.get('/:id', getOrderById);
router.post('/', validateOrder, createOrder);
router.patch('/:id/status', updateOrderStatus);

module.exports = router;
