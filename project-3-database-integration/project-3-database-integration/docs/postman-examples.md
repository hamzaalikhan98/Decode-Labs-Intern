# Postman Testing Examples

Base URL:

```text
http://localhost:5000
```

## Products

### GET all products
```http
GET /api/products
```

### GET filtered products
```http
GET /api/products?category=electronics
GET /api/products?search=watch
GET /api/products?featured=true
```

### POST create product
```http
POST /api/products
Content-Type: application/json
```

```json
{
  "name": "Gaming Mouse",
  "category": "electronics",
  "price": 2500,
  "stock": 20,
  "description": "RGB gaming mouse with high DPI sensor.",
  "image": "https://placehold.co/600x400?text=Gaming+Mouse",
  "isFeatured": true
}
```

### PUT update product
```http
PUT /api/products/PRODUCT_ID
Content-Type: application/json
```

```json
{
  "price": 2300,
  "stock": 35
}
```

### DELETE product
```http
DELETE /api/products/PRODUCT_ID
```

## Users

### POST create user
```http
POST /api/users
Content-Type: application/json
```

```json
{
  "name": "Ali Khan",
  "email": "ali@example.com",
  "phone": "03222222222",
  "role": "customer"
}
```

## Orders

### POST create order
```http
POST /api/orders
Content-Type: application/json
```

```json
{
  "customer": "USER_ID",
  "items": [
    {
      "product": "PRODUCT_ID",
      "quantity": 2
    }
  ],
  "shippingAddress": {
    "city": "Islamabad",
    "address": "Street 10, Sector G-10"
  }
}
```

### PATCH order status
```http
PATCH /api/orders/ORDER_ID/status
Content-Type: application/json
```

```json
{
  "status": "delivered"
}
```
