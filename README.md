# 📝 Blog API

A RESTful **Blog API** built with **TypeScript**, **Express**, **MongoDB**, and **JWT Authentication**.  
It supports **user registration**, **login**, **role-based access control**, and **blog post management**.

---

## 🚀 Features

- ✅ User Registration (Sign Up)
- ✅ User Login with JWT Authentication
- ✅ Password Hashing using bcrypt
- ✅ Role-based Authorization (User, Admin, Super Admin)
- ✅ Create and Fetch Blog Posts
- ✅ Delete Restrictions:
  - Only **Admins** and **Super Admins** can delete posts.
  - Only **Super Admins** can delete users and admins.
- ✅ Protected Routes with JWT Middleware
- ✅ Token Verification & Error Handling

---

## 🧩 Tech Stack

| Layer                 | Technology           |
| --------------------- | -------------------- |
| Language              | TypeScript           |
| Framework             | Express.js           |
| Database              | MongoDB + Mongoose   |
| Authentication        | JSON Web Token (JWT) |
| Password Security     | bcryptjs             |
| Environment Variables | dotenv               |

---

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/blog-api.git
cd blog-api

bun install

PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/blogdb

JWT_SECRET=your_secret_key_here

bun run dev
```

## 🧠 How to Use

🔐 1. Register a User

POST /api/auth/signup
Body (JSON):

```{
  "username": "kingdav",
  "email": "king@example.com",
  "password": "123456",
  "role": "user"
}
```

## Response

```{
  "message": "User created successfully",
  "user": {
    "id": "66a8d7b8f2...",
    "token": "jwt_token_here",
    "username": "kingdav",
    "email": "king@example.com",
    "role": "user"
  }
}
```

## 🔑 2. Log In a User

POST /api/auth/login
Body (JSON):

```{
  "email": "king@example.com",
  "password": "123456"
}
```

## Response

```{
  "message": "User loggedIn successfully",
  "user": {
    "id": "66a8d7b8f2...",
    "token": "jwt_token_here",
    "username": "kingdav",
    "email": "king@example.com"
  }
}
```

## 🔒 Role-Based Access Control

Role Permissions
User Create and view posts
Admin Create, view, and delete posts
Super Admin Full access — can delete posts, users, and admins

# 👨‍💻 Author

### King_Dav

GitHub: @King12-D
