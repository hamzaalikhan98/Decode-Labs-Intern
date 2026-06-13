# Project 2: Backend API Development

This is a simple backend API for an e-commerce application. It is built with Node.js and Express.js. The API handles products, users, and orders.

## Project Goal

Develop a simple backend API to handle application logic.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON file storage
- REST API
- Postman for testing

## Main Features

- Create API endpoints using Express.js
- GET, POST, PUT, PATCH, and DELETE requests
- Product management
- User management
- Order management
- Input validation
- Error handling
- JSON responses
- CORS enabled

## Folder Structure

```text
project-2-backend-api/
├── controllers/
│   ├── orderController.js
│   ├── productController.js
│   └── userController.js
├── data/
│   ├── orders.json
│   ├── products.json
│   └── users.json
├── middleware/
│   ├── errorMiddleware.js
│   └── validateMiddleware.js
├── routes/
│   ├── orderRoutes.js
│   ├── productRoutes.js
│   └── userRoutes.js
├── utils/
│   └── fileDB.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## How to Run

### Step 1: Open project folder

```bash
cd project-2-backend-api
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Create .env file

Copy `.env.example` and rename it to `.env`.

```env
PORT=5000
NODE_ENV=development
```

### Step 4: Run server

```bash
npm run dev
```

Or:

```bash
npm start
```

Server will run at:

```text
http://localhost:5000
```

## API Endpoints

### Products

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get single product |
| POST | /api/products | Create new product |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |

### Users

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get single user |
| POST | /api/users | Create new user |
| DELETE | /api/users/:id | Delete user |

### Orders

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/orders | Get all orders |
| GET | /api/orders/:id | Get single order |
| POST | /api/orders | Create new order |
| PATCH | /api/orders/:id/status | Update order status |

## Postman Testing Examples

### Create Product

Method: `POST`

URL:

```text
http://localhost:5000/api/products
```

Body:

```json
{
  "name": "Laptop Bag",
  "price": 3000,
  "category": "Accessories",
  "stock": 20,
  "description": "Durable laptop bag for students and office use"
}
```

### Create User

Method: `POST`

URL:

```text
http://localhost:5000/api/users
```

Body:

```json
{
  "name": "Ali Khan",
  "email": "ali@example.com",
  "role": "customer"
}
```

### Create Order

Method: `POST`

URL:

```text
http://localhost:5000/api/orders
```

Body:

```json
{
  "userId": 1,
  "productId": 1,
  "quantity": 1
}
```

## Important Concepts Used

### Backend API

A backend API receives requests from frontend, processes data, and sends responses in JSON format.

### Express.js

Express.js is used to create server routes and API endpoints easily.

### Routing

Routes define API URLs such as `/api/products` and connect them with controller functions.

### Controller

Controller files contain the main logic for each API request.

### Middleware

Middleware runs before the final response. This project uses middleware for validation and error handling.

### JSON File Storage

Data is stored in JSON files instead of a database to keep the project simple and easy.

## Author

Muhammad Asad Afzal
