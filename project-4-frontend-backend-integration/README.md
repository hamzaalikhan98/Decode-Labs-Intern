# Project 4: Frontend & Backend Integration

This is a complete full stack e-commerce project. It connects a React frontend with a Node.js/Express backend and MongoDB database.

## Main Goal

Integrate frontend with backend APIs.

## Key Features

- React frontend with responsive UI
- Express backend REST API
- MongoDB database using Mongoose
- Dynamic product display from database
- Search and category filters
- Add to cart functionality
- Checkout form and order creation
- Add product form using POST request
- Error handling for failed requests
- API dashboard stats

## Folder Structure

```text
project-4-frontend-backend-integration/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   ├── index.html
│   └── package.json
├── package.json
└── README.md
```

## Technologies Used

### Frontend
- React
- Vite
- HTML
- CSS
- JavaScript Fetch API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- Dotenv

## How to Run

### 1. Extract ZIP and open folder in VS Code

Open this folder:

```text
project-4-frontend-backend-integration
```

### 2. Install all dependencies

```bash
npm run install-all
```

### 3. Create `.env` file

Go to `backend` folder. Copy `.env.example` and rename it to `.env`.

Write this inside `.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/trendify_project4
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### 4. Start MongoDB

Make sure MongoDB is running on your laptop.

### 5. Add sample products

```bash
npm run seed
```

### 6. Run frontend and backend together

```bash
npm run dev
```

Frontend will run on:

```text
http://localhost:5173
```

Backend will run on:

```text
http://localhost:5000
```

## API Endpoints

### Products

```text
GET     /api/products
GET     /api/products/:id
POST    /api/products
PUT     /api/products/:id
DELETE  /api/products/:id
```

### Orders

```text
GET     /api/orders
POST    /api/orders
PATCH   /api/orders/:id/status
```

### Stats

```text
GET     /api/stats
```

## How This Project Matches Project 4 Requirements

- Frontend sends requests to backend using Fetch API.
- Backend receives requests and responds with JSON data.
- Products and orders are stored in MongoDB.
- UI displays dynamic data from backend APIs.
- Errors are handled and shown on the frontend.
- Full stack flow is complete: Frontend → Backend → Database → Backend → Frontend.
