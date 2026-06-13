function validateProduct(req, res, next) {
  const { name, price, category, stock } = req.body;

  if (!name || !price || !category || stock === undefined) {
    return res.status(400).json({
      success: false,
      message: 'Name, price, category and stock are required'
    });
  }

  if (Number(price) <= 0 || Number(stock) < 0) {
    return res.status(400).json({
      success: false,
      message: 'Price must be greater than 0 and stock cannot be negative'
    });
  }

  next();
}

function validateUser(req, res, next) {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Name and email are required'
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address'
    });
  }

  next();
}

function validateOrder(req, res, next) {
  const { userId, productId, quantity } = req.body;

  if (!userId || !productId || !quantity) {
    return res.status(400).json({
      success: false,
      message: 'User ID, Product ID and quantity are required'
    });
  }

  if (Number(quantity) <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Quantity must be greater than 0'
    });
  }

  next();
}

module.exports = { validateProduct, validateUser, validateOrder };
