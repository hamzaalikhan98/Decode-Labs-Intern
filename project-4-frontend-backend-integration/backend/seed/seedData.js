import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

dotenv.config();
await connectDB();

const products = [
  {
    name: 'Urban Smart Watch',
    category: 'Electronics',
    price: 6500,
    oldPrice: 8500,
    rating: 4.8,
    stock: 18,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    description: 'A stylish smart watch with fitness tracking, notifications and long battery life.',
    featured: true
  },
  {
    name: 'Premium Wireless Headphones',
    category: 'Electronics',
    price: 9200,
    oldPrice: 11500,
    rating: 4.7,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    description: 'Comfortable noise-reducing headphones for music, classes and work.',
    featured: true
  },
  {
    name: 'Classic Denim Jacket',
    category: 'Fashion',
    price: 4800,
    oldPrice: 6000,
    rating: 4.5,
    stock: 20,
    image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80',
    description: 'Everyday denim jacket with a clean modern fit.',
    featured: false
  },
  {
    name: 'Minimal Sneakers',
    category: 'Fashion',
    price: 7300,
    oldPrice: 9000,
    rating: 4.6,
    stock: 15,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    description: 'Comfortable sneakers suitable for casual and university wear.',
    featured: true
  },
  {
    name: 'Glow Care Kit',
    category: 'Beauty',
    price: 3100,
    oldPrice: 3900,
    rating: 4.4,
    stock: 25,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80',
    description: 'Daily skincare kit with cleanser, moisturizer and serum.',
    featured: false
  },
  {
    name: 'Desk Organizer Set',
    category: 'Home',
    price: 2600,
    oldPrice: 3300,
    rating: 4.3,
    stock: 30,
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80',
    description: 'A neat desk set to organize stationery, notes and small devices.',
    featured: false
  }
];

try {
  await Product.deleteMany();
  await Order.deleteMany();
  await Product.insertMany(products);
  console.log('Sample products inserted successfully');
  process.exit();
} catch (error) {
  console.error(error);
  process.exit(1);
}
