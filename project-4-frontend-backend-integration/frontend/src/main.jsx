import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { api } from './api.js';
import './styles.css';

const categories = ['All', 'Fashion', 'Electronics', 'Beauty', 'Home'];

function App() {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0 });
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [orderMessage, setOrderMessage] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError('');
      const result = await api.getProducts(category, search);
      setProducts(result.data);
    } catch (err) {
      setError(err.message || 'Unable to load products. Please check backend server.');
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const result = await api.getStats();
      setStats(result.data);
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [category]);

  useEffect(() => {
    const timer = setTimeout(loadProducts, 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    loadStats();
  }, []);

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item._id === product._id);
      if (existing) {
        return current.map((item) => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => setCart((current) => current.filter((item) => item._id !== productId));

  const placeOrder = async (event) => {
    event.preventDefault();
    setOrderMessage('');

    if (cart.length === 0) {
      setOrderMessage('Please add at least one product to cart.');
      return;
    }

    const form = new FormData(event.currentTarget);
    const order = {
      customerName: form.get('customerName'),
      email: form.get('email'),
      phone: form.get('phone'),
      address: form.get('address'),
      items: cart.map((item) => ({ product: item._id, quantity: item.quantity }))
    };

    try {
      const result = await api.createOrder(order);
      setOrderMessage(result.message);
      setCart([]);
      event.currentTarget.reset();
      loadProducts();
      loadStats();
    } catch (err) {
      setOrderMessage(err.message);
    }
  };

  return (
    <>
      <header className="site-header">
        <nav className="navbar container">
          <a href="#home" className="logo">Trendify<span>Store</span></a>
          <button className="menu-btn" onClick={() => setMobileMenu(!mobileMenu)}>☰</button>
          <div className={mobileMenu ? 'nav-links open' : 'nav-links'}>
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#checkout">Checkout</a>
            <a href="#admin">Add Product</a>
          </div>
          <div className="cart-badge">Cart: {cartCount}</div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">Project 4 • Frontend + Backend Integration</p>
              <h1>Modern full stack e-commerce store</h1>
              <p className="hero-text">React frontend sends requests to Express APIs, MongoDB stores products and orders, and the UI updates dynamically.</p>
              <a href="#products" className="primary-btn">Shop Products</a>
            </div>
            <div className="hero-card">
              <h3>Live API Dashboard</h3>
              <div className="stats">
                <span><b>{stats.products}</b> Products</span>
                <span><b>{stats.orders}</b> Orders</span>
                <span><b>Rs {stats.revenue}</b> Revenue</span>
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="section container">
          <div className="section-title">
            <p className="eyebrow">Dynamic Data</p>
            <h2>Products from Backend API</h2>
          </div>

          <div className="toolbar">
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." />
            <div className="category-list">
              {categories.map((cat) => (
                <button key={cat} className={category === cat ? 'active' : ''} onClick={() => setCategory(cat)}>{cat}</button>
              ))}
            </div>
          </div>

          {loading && <p className="info">Loading products from database...</p>}
          {error && <p className="error">{error}</p>}
          {!loading && !error && products.length === 0 && <p className="info">No products found.</p>}

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product._id}>
                <img src={product.image} alt={product.name} />
                <div className="product-body">
                  <span className="tag">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="price-row">
                    <strong>Rs {product.price}</strong>
                    {product.oldPrice > 0 && <del>Rs {product.oldPrice}</del>}
                  </div>
                  <div className="meta">⭐ {product.rating} • Stock: {product.stock}</div>
                  <button disabled={product.stock === 0} onClick={() => addToCart(product)}>{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="checkout" className="section checkout-section">
          <div className="container checkout-grid">
            <div className="cart-box">
              <h2>Your Cart</h2>
              {cart.length === 0 ? <p className="info">Cart is empty.</p> : cart.map((item) => (
                <div className="cart-item" key={item._id}>
                  <span>{item.name} × {item.quantity}</span>
                  <strong>Rs {item.price * item.quantity}</strong>
                  <button onClick={() => removeFromCart(item._id)}>Remove</button>
                </div>
              ))}
              <h3>Total: Rs {cartTotal}</h3>
            </div>

            <form className="order-form" onSubmit={placeOrder}>
              <h2>Place Order</h2>
              <input name="customerName" required placeholder="Full name" />
              <input name="email" required type="email" placeholder="Email address" />
              <input name="phone" required placeholder="Phone number" />
              <textarea name="address" required placeholder="Delivery address"></textarea>
              <button type="submit">Submit Order</button>
              {orderMessage && <p className="message">{orderMessage}</p>}
            </form>
          </div>
        </section>

        <AdminProduct onProductAdded={() => { loadProducts(); loadStats(); }} />
      </main>

      <footer className="footer">
        <p>© 2026 Trendify Store. Full Stack Project 4 by Muhammad Asad Afzal.</p>
      </footer>
    </>
  );
}

function AdminProduct({ onProductAdded }) {
  const [message, setMessage] = useState('');

  const submitProduct = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const product = {
      name: form.get('name'),
      category: form.get('category'),
      price: Number(form.get('price')),
      oldPrice: Number(form.get('oldPrice')),
      rating: Number(form.get('rating')),
      stock: Number(form.get('stock')),
      image: form.get('image'),
      description: form.get('description')
    };

    try {
      const result = await api.createProduct(product);
      setMessage(result.message);
      event.currentTarget.reset();
      onProductAdded();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <section id="admin" className="section container">
      <div className="section-title">
        <p className="eyebrow">POST Request</p>
        <h2>Add New Product</h2>
      </div>
      <form className="admin-form" onSubmit={submitProduct}>
        <input name="name" required placeholder="Product name" />
        <select name="category" required>
          <option>Fashion</option>
          <option>Electronics</option>
          <option>Beauty</option>
          <option>Home</option>
        </select>
        <input name="price" required type="number" placeholder="Price" />
        <input name="oldPrice" type="number" placeholder="Old price" />
        <input name="rating" required type="number" step="0.1" min="0" max="5" defaultValue="4.5" placeholder="Rating" />
        <input name="stock" required type="number" defaultValue="10" placeholder="Stock" />
        <input name="image" required placeholder="Image URL" />
        <textarea name="description" required placeholder="Product description"></textarea>
        <button type="submit">Add Product to Database</button>
      </form>
      {message && <p className="message">{message}</p>}
    </section>
  );
}

createRoot(document.getElementById('root')).render(<App />);
