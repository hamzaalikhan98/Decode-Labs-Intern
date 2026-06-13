# 🚀 Decode Labs Internship Projects

<div align="center">

# Full Stack Development Internship  
### By **Hamza Ali Khan**

A complete collection of frontend, backend, database, and full stack integration projects completed during the **Decode Labs Internship Program**.

</div>

---

## 📌 About This Repository

This repository contains **4 internship projects**. Each project is placed in a separate folder so it is easy to understand, run, and review.

The projects show the complete full stack development journey:

**Frontend Design → Backend API → Database Integration → Full Stack App**

---

## 📁 Repository Layout

Decode-Labs-Intern/

├── ecommerce-project-1/  
│   ├── index.html  
│   ├── style.css  
│   ├── script.js  
│   └── images/  

├── project-2-backend-api/  
│   ├── controllers/  
│   ├── routes/  
│   ├── middleware/  
│   ├── utils/  
│   ├── data/  
│   ├── server.js  
│   └── package.json  

├── project-3-database-integration/  
│   ├── config/  
│   ├── controllers/  
│   ├── models/  
│   ├── routes/  
│   ├── middleware/  
│   ├── seed/  
│   ├── server.js  
│   └── package.json  

├── project-4-frontend-backend-integration/  
│   ├── frontend/  
│   ├── backend/  
│   └── package.json  

└── README.md  

---

# 🧩 Projects Overview

## ✅ Project 1: Responsive E-Commerce Website

### 📖 Description

Project 1 is a responsive e-commerce frontend website built using **HTML, CSS, and JavaScript**.  
It focuses on layout design, responsiveness, user interface, and basic interactivity.

### ✨ Features

- Responsive navigation bar
- Mobile menu
- Hero section
- Product cards
- Category/filter buttons
- Add to cart feature
- Cart sidebar
- Total price calculation
- Contact form validation
- Footer section
- Mobile, tablet, and desktop responsive layout

### 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript

### ▶️ How to Run

Open this file in your browser:

ecommerce-project-1/index.html

---

## ✅ Project 2: Backend API Development

### 📖 Description

Project 2 is a backend API developed using **Node.js and Express.js**.  
It provides API routes for products, users, and orders.

### ✨ Features

- Express.js server
- Product API
- User API
- Order API
- GET, POST, PUT, PATCH, DELETE methods
- Input validation
- Error handling
- JSON file-based data storage
- API testing support

### 🛠️ Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API

### ▶️ How to Run

cd project-2-backend-api  
npm install  
npm run dev  

Server will run on:

http://localhost:5000

### 🔗 API Routes

GET     /api/products  
POST    /api/products  
PUT     /api/products/:id  
DELETE  /api/products/:id  

GET     /api/users  
POST    /api/users  

GET     /api/orders  
POST    /api/orders  
PATCH   /api/orders/:id/status  

---

## ✅ Project 3: Database Integration

### 📖 Description

Project 3 connects the backend API with **MongoDB** using **Mongoose**.  
It stores and retrieves products, users, and orders from a database.

### ✨ Features

- MongoDB database connection
- Mongoose schemas and models
- Product model
- User model
- Order model
- CRUD operations
- Seed/sample data
- Error handling
- Database-based data storage

### 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript

### ▶️ How to Run

cd project-3-database-integration  
npm install  

Create a `.env` file and add:

PORT=5000  
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_project3  
NODE_ENV=development  

Add sample data:

npm run seed  

Run the server:

npm run dev  

Server will run on:

http://localhost:5000

---

## ✅ Project 4: Frontend and Backend Integration

### 📖 Description

Project 4 is a complete full stack e-commerce application.  
It connects the **React frontend** with the **Express backend API** and stores data in **MongoDB**.

### ✨ Features

- React frontend
- Express backend
- MongoDB database
- Dynamic products from API
- Product search
- Category filter
- Add to cart system
- Checkout form
- Add new product form
- API error handling
- Responsive UI
- Complete full stack flow

### 🛠️ Technologies Used

- React
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- CSS

### ▶️ How to Run

cd project-4-frontend-backend-integration  
npm run install-all  

Create a `.env` file inside the `backend` folder and add:

PORT=5000  
MONGO_URI=mongodb://127.0.0.1:27017/trendify_project4  
NODE_ENV=development  
CLIENT_URL=http://localhost:5173  

Add sample data:

npm run seed  

Run frontend and backend:

npm run dev  

Frontend will run on:

http://localhost:5173

Backend will run on:

http://localhost:5000

---

# 🎨 Project Flow Layout

Project 1  
Responsive Frontend Website  
HTML + CSS + JavaScript  

⬇️

Project 2  
Backend API Development  
Node.js + Express.js  

⬇️

Project 3  
Database Integration  
MongoDB + Mongoose  

⬇️

Project 4  
Frontend and Backend Integration  
React + Express + MongoDB  

---

# 📊 Skills Practiced

| Skill Area | Covered Concepts |
|---|---|
| Frontend | HTML, CSS, JavaScript, Responsive Design |
| Layout | Flexbox, Grid, Media Queries |
| Backend | Node.js, Express.js, REST APIs |
| Database | MongoDB, Mongoose, Schemas, Models |
| Full Stack | React + Express Integration |
| API Handling | GET, POST, PUT, PATCH, DELETE |
| Testing | Browser Testing, Postman Testing |
| Project Structure | Clean folders, reusable code, README documentation |

---

# 📌 Important Notes

Do not upload these files/folders to GitHub:

- node_modules
- .env

Make sure `.gitignore` contains:

node_modules  
.env  

---
# 👨‍💻 Author

**Hamza Ali Khan**

Full Stack Development Intern  
Decode Labs

---

<div align="center">

## ⭐ Decode Labs Internship  
### Full Stack Development Projects

</div>