<div align="center">

# 🍽️ KINGSTONE RESTAURANT

### Premium Restaurant Website

A modern, elegant, fully responsive restaurant website built using **React**, **Vite**, **Tailwind CSS**, and modern frontend technologies.

Designed to deliver a luxury dining experience while demonstrating industry-standard frontend architecture and development practices.

---

![GitHub stars](https://img.shields.io/github/stars/yourusername/kingstone-restaurant?style=for-the-badge)
![GitHub forks](https://img.shields.io/github/forks/yourusername/kingstone-restaurant?style=for-the-badge)
![GitHub issues](https://img.shields.io/github/issues/yourusername/kingstone-restaurant?style=for-the-badge)
![GitHub License](https://img.shields.io/github/license/yourusername/kingstone-restaurant?style=for-the-badge)
![GitHub last commit](https://img.shields.io/github/last-commit/yourusername/kingstone-restaurant?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-Latest-purple?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.x-blue?style=for-the-badge&logo=tailwindcss)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?style=for-the-badge&logo=javascript)

</div>

---

# 📖 Overview

Kingstone Restaurant is a premium restaurant web application built with modern frontend technologies.

The website provides customers with a luxurious digital dining experience including:

- Elegant Landing Page
- Online Menu
- Food Categories
- Reservation System
- Online Ordering
- Shopping Cart
- Customer Reviews
- Contact Information
- WhatsApp Ordering
- Responsive Design
- Animations
- Future Backend Integration

---

# 🌟 Live Demo

Frontend

```
https://your-project.vercel.app
```

Backend (Future)

```
https://your-api.railway.app
```

---

# 📸 Screenshots

## Home Page

```
/screenshots/home.png
```

![Homepage](screenshots/home.png)

---

## Menu

```
/screenshots/menu.png
```

![Menu](screenshots/menu.png)

---

## Reservation

```
/screenshots/reservation.png
```

![Reservation](screenshots/reservation.png)

---

## Mobile View

```
/screenshots/mobile.png
```

![Mobile](screenshots/mobile.png)

---

# ✨ Features

## Customer

- Beautiful Landing Page
- Search Food
- Browse Categories
- Featured Meals
- Reservation Booking
- Order Food
- Shopping Cart
- Checkout
- WhatsApp Ordering
- Responsive Design
- Contact Form

---

## Admin (Future)

- Dashboard
- Manage Menu
- Manage Reservations
- Manage Orders
- Customer Management
- Analytics

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Framer Motion
- React Icons
- Swiper
- AOS

---

## Backend (Future)

- Node.js
- Express.js
- PostgreSQL
- Prisma
- JWT Authentication

---

## Deployment

Frontend

- Vercel

Backend

- Railway

Database

- PostgreSQL

---

# 📁 Project Structure

```
kingstone-restaurant/

│
├── public/
│
├── screenshots/
│
├── src/
│
│   ├── assets/
│
│   ├── components/
│   │
│   ├── layouts/
│   │
│   ├── pages/
│   │
│   ├── hooks/
│   │
│   ├── services/
│   │
│   ├── utils/
│   │
│   ├── styles/
│   │
│   ├── routes/
│   │
│   ├── App.jsx
│   │
│   └── main.jsx
│
├── package.json
├── vite.config.js
├── README.md
└── .gitignore

```

---

# 🏗 Architecture

```
                    Browser
                        │
                        ▼
              React + Vite Frontend
                        │
        ┌───────────────┼──────────────┐
        ▼               ▼              ▼
     Components      Routing      State Logic
        │               │              │
        └───────────────┼──────────────┘
                        ▼
                   Axios API
                        │
                        ▼
               Express Backend
                        │
                Authentication
                        │
                        ▼
                  PostgreSQL
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/kingstone-restaurant.git

cd kingstone-restaurant
```

---

## Install Dependencies

```bash
npm install
```

---

## Run Development Server

```bash
npm run dev
```

Open

```
http://localhost:5173
```

---

# 📦 Production Build

```bash
npm run build
```

---

# 👀 Preview Production

```bash
npm run preview
```

---

# 📜 Commands Used During Development

## Create Project

```bash
npm create vite@latest
```

---

## Install Dependencies

```bash
npm install
```

---

## Tailwind CSS

```bash
npm install tailwindcss @tailwindcss/vite
```

---

## React Router

```bash
npm install react-router-dom
```

---

## Axios

```bash
npm install axios
```

---

## Framer Motion

```bash
npm install framer-motion
```

---

## React Icons

```bash
npm install react-icons
```

---

## Swiper

```bash
npm install swiper
```

---

## AOS

```bash
npm install aos
```

---

## Toast Notifications

```bash
npm install react-hot-toast
```

---

## Sweet Alert

```bash
npm install sweetalert2
```

---

# 🌐 Environment Variables

Create

```
.env
```

Example

```env
VITE_API_URL=http://localhost:8000

VITE_WHATSAPP=254141930750

VITE_RESTAURANT_NAME=Kingstone Restaurant
```

---

# 🔌 API Documentation

## Base URL

```
http://localhost:8000/api
```

---

## Authentication

### Login

```
POST /auth/login
```

Body

```json
{
  "email":"user@email.com",
  "password":"password"
}
```

---

## Register

```
POST /auth/register
```

---

## Menu

### Get All Meals

```
GET /menu
```

---

### Get Single Meal

```
GET /menu/:id
```

---

### Search Meal

```
GET /menu/search?q=burger
```

---

## Reservations

Create Reservation

```
POST /reservations
```

---

## Orders

```
POST /orders
```

---

## Contact

```
POST /contact
```

---

# 🚀 Deployment Guide

## Deploy Frontend to Vercel

### Install CLI

```bash
npm install -g vercel
```

Login

```bash
vercel login
```

Deploy

```bash
vercel
```

Production

```bash
vercel --prod
```

---

## Deploy Backend to Railway

Install Railway CLI

```bash
npm install -g @railway/cli
```

Login

```bash
railway login
```

Initialize

```bash
railway init
```

Deploy

```bash
railway up
```

Generate Domain

```bash
railway domain
```

---

# Git Workflow

Clone

```bash
git clone repository-url
```

Status

```bash
git status
```

Add

```bash
git add .
```

Commit

```bash
git commit -m "Added new feature"
```

Push

```bash
git push origin main
```

Pull

```bash
git pull origin main
```

Branch

```bash
git checkout -b feature/menu-page
```

Merge

```bash
git merge feature/menu-page
```

---

# Testing

Run

```bash
npm run dev
```

Open

```
localhost:5173
```

Test

- Navigation
- Mobile View
- Menu
- Reservation
- Forms
- Responsive Layout
- Animations

---

# Roadmap

- ✅ Landing Page
- ✅ Responsive Layout
- ✅ Menu
- ✅ Reservation
- ✅ Contact
- ⏳ Authentication
- ⏳ Shopping Cart
- ⏳ Checkout
- ⏳ Backend API
- ⏳ Payment Integration
- ⏳ Admin Dashboard
- ⏳ Customer Dashboard

---

# Contributing

Contributions are welcome!

1. Fork this repository.
2. Create a new feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Make your changes and ensure they are tested.
4. Commit with a descriptive message:
   ```bash
   git commit -m "feat: add reservation confirmation page"
   ```
5. Push your branch:
   ```bash
   git push origin feature/your-feature-name
   ```
6. Open a Pull Request and describe the changes.

Please follow consistent code style, write clear commit messages, and update documentation when adding new features.

---

# 👨‍💻 Author

## Alpha Odiero

**Software Developer**

**UI/UX Designer**

**Graphic Designer**

Email

```
collinsodiera8@gmail.com
```

Phone

```
+254141930750
```

---

# 📄 License

MIT License

Copyright (c) 2026 Alpha Odiero

Permission is hereby granted, free of charge, to any person obtaining a copy of this software to use, modify, distribute, and sell copies of the Software.

---

# ⭐ Support

If you found this project helpful:

⭐ Star the repository

🍴 Fork the project

🐛 Report bugs

💡 Suggest new features

---

<div align="center">

## 🍽️ Kingstone Restaurant

**Where Great Food Meets Great Experiences**

Made with ❤️ by **Alpha Odiero**

</div>


echo "# kingstone." >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/alpha-odiero/kingstone..git
git push -u origin main