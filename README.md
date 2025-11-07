# MyNotes

MyNotes is a full-stack MERN (MongoDB, Express, React, Node.js) application that helps users create, organize, and manage their personal notes securely.
It includes user authentication, protected routes, and CRUD operations for notes and users with a clean and simple design.

---

### Features

#### Authentication & Authorization

* JWT-based secure login, signup, and logout
* Token stored in cookies
* Auto-login maintained after page reload
* Protected routes accessible only to authenticated users

#### Notes Management

* Create, edit, view, and delete notes
* Search functionality from the header
* Dialog confirmation for actions like update account details, delete account, delete notes and logout user

#### User Account

* Update account details and change password
* Delete account permanently
* Profile page showing username, email, and join date

---

### 💻 Tech Stack

**Frontend**

* React.js
* React Router
* React Hook Form
* React Hooks
* Context API
* Tailwind CSS

**Backend**

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose ODM
* JWT Authentication
* Express Middleware & Validation

---

### ⚙️ Setup Instructions

#### 1. Clone the repository

```bash
git clone https://github.com/Farruxh/muhammad-farrukh-mern-10pshine.git
cd muhammad-farrukh-mern-10pshine
```

#### 2. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

#### 3. Create `.env` file in backend folder

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET = your_access_token_secret
ACCESS_TOKEN_EXPIRY = your_desired_expiry
REFRESH_TOKEN_SECRET = your_refresh_token_secret
REFRESH_TOKEN_EXPIRY = your_desired_expiry
```

#### 4. Run the project

```bash
# Run backend
cd backend
npm run dev

# Run frontend
cd frontend
npm run dev
```

---

## What I Learned

- Managing global state using **React Context API**
- Handling real-world authentication and protected routes using **JWT** and middleware
- Building reusable React components with a focus on modular structure
- Working with **React Hook Form** for form validation and efficient form state management
- Using **React Router** for dynamic and nested routing
- Debugging and resolving common React errors effectively
- Understanding practical use of hooks like **useEffect** for managing side effects (authentication, data fetching, etc.)
- Gaining deeper understanding of backend integration, request handling, and error responses
- Strengthened ability to securely connect frontend and backend systems using **cookies** and **tokens**

---

### 📚 Summary

MyNotes is more than just a notes app, it’s a reflection of everything I learned during my **10Pearls Shine Internship Program**.
It taught me how to approach real-world development problems, integrate React hooks effectively, manage authentication with backend APIs, and maintain a clean project structure.
This project gave me confidence in full-stack development and helped me understand how frontend and backend systems work together in a professional-grade application.
