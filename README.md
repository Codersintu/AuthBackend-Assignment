# AuthBackend-Assignment
# 🔐 Auth Backend (Node + TypeScript + MongoDB)

A simple and production-ready authentication backend built with **Node.js**, **TypeScript**, **Express**, and **MongoDB**.

Includes:
- User registration
- Login with JWT
- Password hashing
- Role-based access (user/admin)
- Type-safe models
- Clean folder structure
- CRUD operation
---

## 🚀 Tech Stack

- Node.js
- TypeScript
- Express
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

---

## 📁 Project Structure
src
│
├── controller → business logic

├── middleware → auth / guards

├── module → mongoose models

├── router → routes

├── zodValidation → request validation schemas

│
├── dbConnect.ts → database connection

├── index.ts → server entry point


## ⚙️ Setup Instructions

### 1. Clone repo

```bash
git clone <repo-url>
cd AuthBackend


2. Install dependencies
npm install


3. 🔑 Environment Variables
Create .env file in root:
1. add MONGO_DB=your db url
2. JWT_SECRET=your secret key


▶️ Run Server
npm run dev



## Scalability Notes

- Modular structure (routes/controllers/services)
- Stateless JWT auth
- Can add Redis caching
- Can split into microservices
- Docker for easy deployment
- Load balancing possible
- DB indexing for performance

