# ✅ `travel-chatbot-ui` — PROFESSIONAL README

```md
# Travel Chatbot UI

## 📌 Overview

This repository contains the **frontend user interface** for a session-based Travel Chatbot.  
The UI enables users to:

- Create and manage multiple chat sessions
- Interact with the chatbot seamlessly
- Switch between conversations without losing context
- Experience a clean and intuitive chat interface

The UI is fully decoupled from backend logic and communicates purely via API calls.

---

## 🎯 Objective

The goal of this UI is to demonstrate:
- Frontend state management for conversational apps
- Session-based UX similar to real-world chat applications
- Clean UI architecture suitable for production systems

---

## 🧠 UI Flow

````

User
│
│ Types message
▼
Chat Interface (React)
│
│ POST request with sessionId
▼
Backend API
│
▼
Bot Response displayed in UI

```

---

## 🛠️ Tech Stack

- **React**
- **Vite**
- **JavaScript (ES6+)**
- **CSS**
- **React Markdown**

---

## 📂 Project Structure

```

travel-chatbot-ui/
│
├── public/
├── src/
│   ├── App.jsx        # Main chatbot logic and UI
│   ├── main.jsx       # React entry point
│   ├── index.css      # Global styles
│   └── assets/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md

````

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone https://github.com/RishabhRaushan/travel-chatbot-ui.git
cd travel-chatbot-ui
````

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start the development server

```bash
npm run dev
```

The application will run on:

```
http://localhost:5173
```

---

## 🔗 Backend Dependency

This UI expects the backend to be running at:

```
http://localhost:3000
```

Ensure the backend server is started before interacting with the chatbot.

---

## ✨ Key Features

* Multi-session chat management
* Dynamic session creation and deletion
* Typing indicator for better UX
* Smooth message rendering
* Clean and minimal design

---

## 🧩 Design Decisions

* Sessions stored in frontend state
* Backend treated as a pure API service
* UI built to be easily extendable
* Clear separation of concerns

---

## 📈 Future Improvements

* Persistent sessions using local storage or database
* Authentication support
* Mobile responsiveness
* UI animations and themes
* Deployment to Vercel / Netlify

---

## 👨‍💻 Author

**Rishabh Raushan**
AI/ML Engineering Student
