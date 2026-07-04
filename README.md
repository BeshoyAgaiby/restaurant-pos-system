# 🍽️ Restaurant POS System - Backend

A RESTful API for a Restaurant Point of Sale (POS) system built with **Node.js**, **Express.js**, and **MongoDB**. The API provides complete restaurant management including categories, products, orders, image uploads, and an AI-powered chatbot.

---

## 🚀 Features

- 🔐 RESTful API Architecture
- 📂 Category Management (CRUD)
- 🍔 Product Management (CRUD)
- 🛒 Order Management
- 🧾 Automatic Invoice Number Generation
- ☁️ Image Upload with Cloudinary
- 🤖 AI Chatbot Integration (Groq API)
- 🌍 CORS Enabled
- ✅ Request Validation
- ⚡ Global Error Handling
- 📦 MongoDB with Mongoose
- 📝 Clean Project Structure

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Joi
- Cloudinary
- Multer
- Groq API
- dotenv

---

## 📁 Project Structure

```
src
│
├── modules
│   ├── categories
│   ├── products
│   ├── orders
│   └── chatbot
│
├── middlewares
├── utilities
├── database
├── app.js
└── server.js
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/your-username/restaurant-pos-backend.git
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=3000

DB_CONNECTION=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

GROQ_API_KEY=
```

Run the project

```bash
npm start
```

Development

```bash
npm run dev
```

---

## 📌 API Modules

### Categories

- Create Category
- Update Category
- Delete Category
- Get All Categories

### Products

- Create Product
- Update Product
- Delete Product
- Get Products
- Filter Products by Category

### Orders

- Create Order
- Get All Orders
- Get Single Order

### Chatbot

- AI Assistant Endpoint

---

## ☁️ Image Upload

Product and category images are uploaded to **Cloudinary** and stored as secure URLs.

---

## 🤖 AI Chatbot

The backend integrates with the **Groq API** to provide an AI assistant capable of answering general user questions.

---

## 📷 Frontend

This backend is designed to work with the Restaurant POS React frontend.

---

## 👨‍💻 Author

**Beshoy Agaiby**

GitHub: https://github.com/BeshoyAgaiby

صوره من داخل الموقع

## 📸 System Preview

![Restaurant POS](restaurant-pos.png)