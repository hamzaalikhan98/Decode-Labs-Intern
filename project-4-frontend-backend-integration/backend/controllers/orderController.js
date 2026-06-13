import Order from '../models/Order.js';
import Product from '../models/Product.js';

export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().populate('items.product', 'name image category').sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
};

export const createOrder = async (req, res, next) => {
  try {
    const { customerName, email, phone, address, items } = req.body;

    if (!items || items.length === 0) {
      res.status(400);
      throw new Error('Order must contain at least one item');
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        res.status(404);
        throw new Error(`Product not found: ${item.product}`);
      }
      if (product.stock < item.quantity) {
        res.status(400);
        throw new Error(`${product.name} has only ${product.stock} items in stock`);
      }

      product.stock -= item.quantity;
      await product.save();

      totalAmount += product.price * item.quantity;
      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity
      });
    }

    const order = await Order.create({ customerName, email, phone, address, items: orderItems, totalAmount });
    res.status(201).json({ success: true, message: 'Order placed successfully', data: order });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }
    res.json({ success: true, message: 'Order status updated', data: order });
  } catch (error) {
    next(error);
  }
};
