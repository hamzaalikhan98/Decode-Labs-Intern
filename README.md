# Decode Labs Intern

This repository contains all projects completed during the Decode Labs Full Stack Development Internship.

## Repository Structure

```text
Decode-Labs-Intern/
│
├── ecommerce-project-1/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── images/
│
├── project-2-backend-api/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── data/
│   ├── server.js
│   └── package.json
│
├── project-3-database-integration/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── seed/
│   ├── server.js
│   └── package.json
│
├── project-4-frontend-backend-integration/
│   ├── frontend/
│   ├── backend/
│   └── package.json
│
└── README.md
```

## Project 1: Responsive E-Commerce Website

Project 1 is a responsive frontend e-commerce website developed using HTML, CSS, and JavaScript.

### Features

- Responsive navigation bar
- Hero section
- Product cards
- Category/filter buttons
- Add to cart functionality
- Cart sidebar
- Total price calculation
- Contact form validation
- Footer section
- Mobile, tablet, and desktop responsive design

### Technologies Used

- HTML5
- CSS3
- JavaScript

### How to Run

Open the following file in any browser:

```text
ecommerce-project-1/index.html
```

---

## Project 2: Backend API Development

Project 2 is a backend API developed using Node.js and Express.js. It handles application logic and provides API endpoints for products, users, and orders.

### Features

- Express.js server
- Product API
- User API
- Order API
- GET, POST, PUT, PATCH, and DELETE routes
- Input validation
- Error handling
- JSON file-based data storage

### Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API

### How to Run

```bash
cd project-2-backend-api
npm install
npm run dev
```

Server will run on:

```text
http://localhost:5000
```

### Main API Routes

```text
GET     /api/products
POST    /api/products
PUT     /api/products/:id
DELETE  /api/products/:id

GET     /api/users
POST    /api/users

GET     /api/orders
POST    /api/orders
PATCH   /api/orders/:id/status
```

---

## Project 3: Database Integration

Project 3 connects the backend API with MongoDB database using Mongoose. It stores and retrieves data from the database.

### Features

- MongoDB database connection
- Mongoose schemas and models
- Product model
- User model
- Order model
- CRUD operations
- Data validation
- Error handling
- Seed/sample data

### Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript

### How to Run

```bash
cd project-3-database-integration
npm install
```

Create a `.env` file and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_project3
NODE_ENV=development
```

Add sample data:

```bash
npm run seed
```

Run the server:

```bash
npm run dev
```

Server will run on:

```text
http://localhost:5000
```

---

## Project 4: Frontend and Backend Integration

Project 4 is a complete full stack e-commerce application where the frontend communicates with the backend API and displays dynamic data.

### Features

- React frontend
- Express backend
- MongoDB database
- Product listing from API
- Product search
- Category filter
- Add to cart system
- Checkout form
- Add new product form
- API error handling
- Responsive design

### Technologies Used

- React
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- CSS

### How to Run

```bash
cd project-4-frontend-backend-integration
npm run install-all
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/trendify_project4
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Add sample data:

```bash
npm run seed
```

Run frontend and backend:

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

---

## Internship Learning Outcomes

Through these projects, the following concepts were practiced:

- Responsive frontend design
- Semantic HTML structure
- CSS Flexbox and Grid
- JavaScript interactivity
- REST API development
- Backend routing
- CRUD operations
- MongoDB database integration
- Mongoose models and schemas
- Frontend and backend API integration
- Full stack application flow

## Important Note

Do not upload the following folders/files to GitHub:

```text
node_modules
.env
```

Make sure `.gitignore` is added in each Node.js project.

## Author

**Muhammad Asad Afzal**

Full Stack Development Internship  
Decode Labs
