# Project 3: Database Integration

This is Project 3 for the Full Stack Development internship. It connects the backend API with a MongoDB database and performs CRUD operations using Mongoose.

## Goal

Connect the backend with a database to store and retrieve application data.

## Key Requirements Covered

- Designed a simple database schema
- Connected Express backend with MongoDB
- Performed CRUD operations
- Used proper data handling and validation
- Added product, user and order collections
- Added database seeding
- Added error handling middleware

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- Postman for API testing

## Project Structure

```text
project-3-database-integration/
├── config/
│   └── db.js
├── controllers/
│   ├── productController.js
│   ├── userController.js
│   └── orderController.js
├── models/
│   ├── Product.js
│   ├── User.js
│   └── Order.js
├── routes/
│   ├── productRoutes.js
│   ├── userRoutes.js
│   └── orderRoutes.js
├── middleware/
│   └── errorMiddleware.js
├── utils/
│   └── asyncHandler.js
├── seed/
│   └── seedData.js
├── docs/
│   └── postman-examples.md
├── server.js
├── package.json
├── .env.example
└── README.md
```

## Database Schema

### Product Collection

```js
{
  name: String,
  category: String,
  price: Number,
  stock: Number,
  description: String,
  image: String,
  isFeatured: Boolean
}
```

### User Collection

```js
{
  name: String,
  email: String,
  phone: String,
  role: String
}
```

### Order Collection

```js
{
  customer: ObjectId,
  items: [
    {
      product: ObjectId,
      quantity: Number,
      price: Number
    }
  ],
  totalAmount: Number,
  status: String,
  shippingAddress: {
    city: String,
    address: String
  }
}
```

## How to Run

### 1. Install Node Modules

```bash
npm install
```

### 2. Create .env File

Create a `.env` file in the main project folder and copy this:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_project3
NODE_ENV=development
```

For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

### 3. Start MongoDB

If you are using local MongoDB, make sure MongoDB is running on your computer.

### 4. Seed Sample Data

```bash
npm run seed
```

### 5. Run the Server

```bash
npm run dev
```

Server will run on:

```text
http://localhost:5000
```

## API Endpoints

### Product APIs

```text
GET     /api/products
GET     /api/products/:id
POST    /api/products
PUT     /api/products/:id
DELETE  /api/products/:id
```

### User APIs

```text
GET     /api/users
GET     /api/users/:id
POST    /api/users
PUT     /api/users/:id
DELETE  /api/users/:id
```

### Order APIs

```text
GET     /api/orders
GET     /api/orders/:id
POST    /api/orders
PATCH   /api/orders/:id/status
DELETE  /api/orders/:id
```

## Example Product JSON

```json
{
  "name": "Gaming Keyboard",
  "category": "electronics",
  "price": 4500,
  "stock": 12,
  "description": "Mechanical gaming keyboard with RGB lights.",
  "image": "https://placehold.co/600x400?text=Keyboard",
  "isFeatured": true
}
```

## Important Notes

- Project 2 used JSON files as temporary storage.
- Project 3 upgrades the backend to MongoDB database storage.
- Data is now permanently stored in the database.
- Mongoose models are used for schema and validation.
- Orders use relationships with User and Product collections.

## Testing

Use Postman or browser to test GET requests. For POST, PUT, PATCH and DELETE, use Postman.

More examples are available in:

```text
docs/postman-examples.md
```
