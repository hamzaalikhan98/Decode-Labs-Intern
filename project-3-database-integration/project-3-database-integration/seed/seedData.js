require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');
const Order = require('../models/Order');

const products = [
  {
    name: 'Wireless Headphones',
    category: 'electronics',
    price: 3500,
    stock: 25,
    description: 'Comfortable wireless headphones with clear sound.',
    image: 'https://placehold.co/600x400?text=Headphones',
    isFeatured: true
  },
  {
    name: 'Smart Watch',
    category: 'electronics',
    price: 6500,
    stock: 15,
    description: 'A modern smart watch for fitness and notifications.',
    image: 'https://placehold.co/600x400?text=Smart+Watch',
    isFeatured: true
  },
  {
    name: 'Cotton T-Shirt',
    category: 'fashion',
    price: 1200,
    stock: 50,
    description: 'Soft cotton t-shirt for daily wear.',
    image: 'https://placehold.co/600x400?text=T-Shirt',
    isFeatured: false
  },
  {
    name: 'Desk Lamp',
    category: 'home',
    price: 2200,
    stock: 30,
    description: 'LED desk lamp suitable for study and work.',
    image: 'https://placehold.co/600x400?text=Desk+Lamp',
    isFeatured: false
  }
];

const users = [
  {
    name: 'Muhammad Asad',
    email: 'asad@example.com',
    phone: '03000000000',
    role: 'admin'
  },
  {
    name: 'Test Customer',
    email: 'customer@example.com',
    phone: '03111111111',
    role: 'customer'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany();
    await User.deleteMany();
    await Order.deleteMany();

    const createdProducts = await Product.insertMany(products);
    const createdUsers = await User.insertMany(users);

    await Order.create({
      customer: createdUsers[1]._id,
      items: [
        {
          product: createdProducts[0]._id,
          quantity: 1,
          price: createdProducts[0].price
        }
      ],
      totalAmount: createdProducts[0].price,
      shippingAddress: {
        city: 'Rawalpindi',
        address: 'Main Road, Pakistan'
      }
    });

    console.log('Database seeded successfully');
    process.exit();
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

seedDatabase();
