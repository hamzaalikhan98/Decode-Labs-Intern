const { readData, writeData, createId } = require('../utils/fileDB');
const FILE_NAME = 'orders.json';

function getAllOrders(req, res) {
  const orders = readData(FILE_NAME);
  res.status(200).json({ success: true, count: orders.length, data: orders });
}

function getOrderById(req, res) {
  const orders = readData(FILE_NAME);
  const order = orders.find(item => item.id === Number(req.params.id));

  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }

  res.status(200).json({ success: true, data: order });
}

function createOrder(req, res) {
  const orders = readData(FILE_NAME);
  const users = readData('users.json');
  const products = readData('products.json');

  const user = users.find(item => item.id === Number(req.body.userId));
  const product = products.find(item => item.id === Number(req.body.productId));

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  if (product.stock < Number(req.body.quantity)) {
    return res.status(400).json({ success: false, message: 'Not enough stock available' });
  }

  const newOrder = {
    id: createId(orders),
    userId: Number(req.body.userId),
    productId: Number(req.body.productId),
    quantity: Number(req.body.quantity),
    status: 'pending'
  };

  product.stock -= Number(req.body.quantity);
  orders.push(newOrder);

  writeData(FILE_NAME, orders);
  writeData('products.json', products);

  res.status(201).json({ success: true, message: 'Order placed successfully', data: newOrder });
}

function updateOrderStatus(req, res) {
  const orders = readData(FILE_NAME);
  const index = orders.findIndex(item => item.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }

  orders[index].status = req.body.status || orders[index].status;
  writeData(FILE_NAME, orders);

  res.status(200).json({ success: true, message: 'Order status updated', data: orders[index] });
}

module.exports = { getAllOrders, getOrderById, createOrder, updateOrderStatus };
