
# COMP3133 – Assignment 1  
## Employee Management System (GraphQL + MongoDB)

**Student Name:** Gabriel Aparicio  
**Student ID:** 101419420  

---

## Project Description

This project is a backend Employee Management System built using:

- Node.js
- Express.js
- GraphQL (Apollo Server)
- MongoDB (Docker)
- Cloudinary (Image Storage)
- JWT Authentication
- bcrypt Password Hashing

The system allows user authentication and full CRUD operations for employees, including profile picture storage using Cloudinary.

---

## Technologies Used

- Node.js
- Express
- Apollo Server (GraphQL)
- MongoDB (Docker container)
- Mongoose
- Cloudinary
- Multer
- bcryptjs
- jsonwebtoken
- Postman (API Testing)

---

## Database Name

comp3133_101419420_Assignment1

Collections:
- users
- employees

---

## Authentication Features

- User Signup
- User Login (username OR email)
- Passwords stored using bcrypt hashing
- JWT token returned upon successful login/signup

---

## Image Upload

Employee profile pictures are uploaded to Cloudinary.

Endpoint:
POST /upload

Returns:
{
  "message": "Upload successful",
  "url": "Cloudinary image URL",
  "public_id": "image id"
}

The returned URL is stored in the `employee_photo` field in MongoDB.

---

## GraphQL Endpoint

POST http://localhost:4000/graphql

---

## Implemented GraphQL Operations

### Mutations
- signup
- addEmployee
- updateEmployee
- deleteEmployee

### Queries
- login
- getAllEmployees
- getEmployeeById
- searchEmployees

---

## ▶️ How to Run the Project

### 1. Start MongoDB (Docker)

docker compose up -d

### 2. Install Dependencies

npm install

### 3. Configure Environment Variables

Create a `.env` file:

PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/comp3133_101419420_Assignment1
JWT_SECRET=your_secret_here

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

### 4. Start Server

npm run dev

Server will run at:
http://localhost:4000/graphql

---

## Testing

All endpoints were tested using Postman.

The Postman collection file is included in the submission.

---

## Submission Contents

- Project ZIP (without node_modules)
- Postman Collection
- Screenshot PDF (all required API tests + MongoDB proof)
- GitHub Repository Link
