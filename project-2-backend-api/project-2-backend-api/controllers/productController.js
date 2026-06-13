const { readData, writeData, createId } = require('../utils/fileDB');
const FILE_NAME = 'products.json';

function getAllProducts(req, res) {
  const products = readData(FILE_NAME);
  const { category, search } = req.query;

  let result = products;

  if (category) {
    result = result.filter(product => product.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    result = result.filter(product => product.name.toLowerCase().includes(search.toLowerCase()));
  }

  res.status(200).json({ success: true, count: result.length, data: result });
}

function getProductById(req, res) {
  const products = readData(FILE_NAME);
  const product = products.find(item => item.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  res.status(200).json({ success: true, data: product });
}

function createProduct(req, res) {
  const products = readData(FILE_NAME);
  const newProduct = {
    id: createId(products),
    name: req.body.name,
    price: Number(req.body.price),
    category: req.body.category,
    stock: Number(req.body.stock),
    description: req.body.description || 'No description added'
  };

  products.push(newProduct);
  writeData(FILE_NAME, products);

  res.status(201).json({ success: true, message: 'Product created successfully', data: newProduct });
}

function updateProduct(req, res) {
  const products = readData(FILE_NAME);
  const index = products.findIndex(item => item.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  products[index] = {
    ...products[index],
    ...req.body,
    price: req.body.price ? Number(req.body.price) : products[index].price,
    stock: req.body.stock !== undefined ? Number(req.body.stock) : products[index].stock
  };

  writeData(FILE_NAME, products);
  res.status(200).json({ success: true, message: 'Product updated successfully', data: products[index] });
}

function deleteProduct(req, res) {
  const products = readData(FILE_NAME);
  const product = products.find(item => item.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  const updatedProducts = products.filter(item => item.id !== Number(req.params.id));
  writeData(FILE_NAME, updatedProducts);

  res.status(200).json({ success: true, message: 'Product deleted successfully' });
}

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };
