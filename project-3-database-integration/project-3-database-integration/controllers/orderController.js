const Order = require('../models/Order');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');

exports.getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate('customer', 'name email phone')
    .populate('items.product', 'name category image')
    .sort({ createdAt: -1 });

  res.json({ success: true, count: orders.length, data: orders });
});

exports.getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate('customer', 'name email phone')
    .populate('items.product', 'name category image');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  res.json({ success: true, data: order });
});

exports.createOrder = asyncHandler(async (req, res) => {
  const { customer, items, shippingAddress } = req.body;

  if (!items || items.length === 0) {
    res.status(400);
    throw new Error('Order items are required');
  }

  let totalAmount = 0;
  const finalItems = [];

  for (const item of items) {
    const product = await Product.findById(item.product);
    if (!product) {
      res.status(404);
      throw new Error(`Product not found: ${item.product}`);
    }

    if (product.stock < item.quantity) {
      res.status(400);
      throw new Error(`Not enough stock for ${product.name}`);
    }

    product.stock -= item.quantity;
    await product.save();

    finalItems.push({
      product: product._id,
      quantity: item.quantity,
      price: product.price
    });

    totalAmount += product.price * item.quantity;
  }

  const order = await Order.create({
    customer,
    items: finalItems,
    totalAmount,
    shippingAddress
  });

  const populatedOrder = await order.populate('customer', 'name email');
  res.status(201).json({ success: true, message: 'Order created successfully', data: populatedOrder });
});

exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  res.json({ success: true, message: 'Order status updated successfully', data: order });
});

exports.deleteOrder = asyncHandler(async (req, res) => {
  const order = await Order.findByIdAndDelete(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  res.json({ success: true, message: 'Order deleted successfully' });
});
