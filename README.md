# Restaurant Management System Backend

This is the backend for a comprehensive Restaurant Management System built as an internship project by a B.Tech CSE (AI & ML) student. It follows industry best practices, the MVC architecture, and is designed to be clean, modular, and beginner-friendly.

## 🚀 Features

1. **User Authentication**: Secure JWT-based authentication with role-based access control (Admin vs Staff). Passwords are hashed using bcrypt.
2. **Menu Management**: Full CRUD operations for menu items. Admins can manage the menu, while everyone can view it.
3. **Table Management**: Manage restaurant tables, capacities, and statuses (`Available`, `Reserved`, `Occupied`).
4. **Order Management**: Place orders securely. The system automatically calculates the total bill based on database prices to prevent tampering.
5. **Inventory Management**: Track raw materials and ingredients. The system **automatically reduces stock** when an order is placed and provides low-stock alerts.
6. **Dashboard Summary**: A unified endpoint that calculates today's sales, total orders, available tables, and lists low-stock items.

## 🛠️ Tech Stack

- **Node.js**: JavaScript runtime environment.
- **Express.js**: Web framework for building the REST API.
- **MongoDB**: NoSQL database for flexible data storage.
- **Mongoose**: Object Data Modeling (ODM) library for MongoDB.
- **JWT & Bcryptjs**: For secure authentication and password hashing.

## 📂 Folder Structure (MVC Architecture)

```
.
├── config/             # Database connection setup
├── controllers/        # Core business logic for handling requests
├── middleware/         # Custom middleware (JWT verification, role checks)
├── models/             # Mongoose database schemas
├── routes/             # Express API route definitions
├── utils/              # Utility functions (e.g., Token generator)
├── app.js              # Express app setup and middleware configuration
├── server.js           # Entry point to start the server
└── package.json        # Project dependencies and scripts
```

## ⚙️ Setup Instructions

Follow these steps to run the project locally:

1. **Prerequisites**: Make sure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/try/download/community) installed and running on your machine.

2. **Clone / Extract the Project**: Navigate to the project folder in your terminal.

3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Environment Variables**:
   Create a `.env` file in the root directory (if not already present) and add the following:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/restaurant_management
   JWT_SECRET=your_super_secret_jwt_key_here
   ```

5. **Start the Server**:
   For development (auto-restarts on changes):
   ```bash
   npm run dev
   ```
   For production:
   ```bash
   npm start
   ```

The server should now be running on `http://localhost:5000` and connected to your local MongoDB instance.

## 📡 API Endpoints Summary

| Feature | Method | Endpoint | Access |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/register` | Public |
| **Auth** | `POST` | `/api/auth/login` | Public |
| **Menu** | `GET` | `/api/menu` | Public |
| **Menu** | `POST`, `PUT`, `DELETE` | `/api/menu` & `/:id` | Admin |
| **Tables** | `GET` | `/api/tables` | Private |
| **Tables** | `POST` | `/api/tables` | Admin |
| **Tables** | `PUT` | `/api/tables/:id/reserve` | Private |
| **Orders** | `GET`, `POST` | `/api/orders` | Private |
| **Orders** | `PUT` | `/api/orders/:id/status` | Private |
| **Inventory**| `GET` | `/api/inventory` | Private |
| **Inventory**| `POST`, `PUT` | `/api/inventory` & `/:id` | Admin |
| **Dashboard**| `GET` | `/api/dashboard` | Private |

## 🧪 Testing with Postman

A Postman collection (`Restaurant_Management_System.postman_collection.json`) is included in the project root.
1. Open Postman.
2. Click **Import** and select the `.json` file.
3. You will have all the pre-configured endpoints ready to test! (Remember to copy the token from the login response and paste it into the `Authorization` -> `Bearer Token` tab for protected routes).
