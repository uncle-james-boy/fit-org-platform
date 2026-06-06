# 🏋️♂️ FITORG: Cloud-Native Fitness Platform

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

> A scalable, secure, and fully deployed full-stack digital ecosystem built for a real-world fitness and wellness organization. Designed to drive athlete recruitment, manage events, and showcase athletic excellence.

🔗 **Live Frontend:** https://fit-org-platform.vercel.app/
🔗 **Live API:** https://fit-org-platform.onrender.com/api/health

---

##  Features

### 🌐 Public Experience
*   **High-Performance UI:** Responsive, component-driven React frontend with Framer Motion animations and a premium dark-mode design system.
*   **Athlete Showcase:** Dynamic grid displaying athlete profiles, goals, and social links fetched in real-time from the cloud database.
*   **Event & Gallery Management:** Dedicated sections for upcoming competitions and media showcases.

### 🔒 Secure Admin Dashboard (Protected)
*   **Stateless JWT Authentication:** Secure login/register flows with bcrypt password hashing and Role-Based Access Control (RBAC).
*   **CRUD Operations:** Full Create, Read, Update, Delete capabilities for managing athletes and events.
*   **Conditional Rendering:** UI dynamically adapts based on user authentication state (hiding admin tools from public users).

---

## 🏗️ Cloud Architecture & Tech Stack

### Frontend
*   **Framework:** React.js (Vite)
*   **Styling:** Tailwind CSS
*   **State Management:** React Context API
*   **Animations:** Framer Motion
*   **Deployment:** Vercel (Edge Network)

### Backend
*   **Runtime:** Node.js
*   **Framework:** Express.js
*   **Security:** Helmet, CORS, JWT, Bcrypt
*   **Logging:** Morgan (Dev), Winston (Prod ready)
*   **Deployment:** Render (Cloud PaaS)

### Database & Cloud
*   **Database:** MongoDB Atlas (NoSQL, Cloud-hosted)
*   **ODM:** Mongoose (Schema validation, indexing)
*   **Secret Management:** `.env` protocols + Cloud Environment Variables

---

## 📂 Project Structure (Monorepo)

```text
fit-org-platform/
├── client/          # React Frontend (Vite + Tailwind)
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # Global state (AuthContext)
│   │   ├── pages/       # Route-level components
│   │   └── services/    # API service layer (Axios)
── server/          # Express Backend
│   ├── config/      # DB connection & cloud config
│   ├── controllers/ # Business logic
│   ├── middleware/  # Auth, RBAC, Error handling
│   ├── models/      # Mongoose schemas
│   └── routes/      # API endpoints
└── docs/            # Architecture diagrams & planning

## 🎯 What I Built & Why It Matters

- **🔐 Secure Login System**: Users can register and login safely. Passwords are encrypted so even I can't see them.
- **☁️ Live on the Internet**: The app is deployed on Vercel (frontend) and Render (backend) - anyone can use it right now.
- **🧪 Automated Tests**: I wrote tests that automatically check if the login system works, so updates don't break things.
- **📱 Works on Any Device**: The design adapts to phones, tablets, and desktops automatically.
- **⚡ Fast & Smooth**: Uses modern animations and lazy-loading so pages load instantly.
- **💾 Cloud Database**: Stores all athlete data in MongoDB Atlas (cloud), accessible from anywhere.