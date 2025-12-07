
# GVCC Product App

## Overview

GVCC Product App is a full-stack web application demonstrating a product catalog with search, pagination, and enquiry features. This project was built as part of a professional assignment to showcase frontend and backend development skills using modern web technologies.

---

## Key Features

* **Product Listing & Search**: Browse all products with search functionality.
* **Pagination**: Efficient product pagination for better performance.
* **Product Details**: View detailed information about each product.
* **Enquiry Form**: Users can submit enquiries about products.
* **Admin Enquiry View**: Admin can view all submitted enquiries with product references.
* **Database Integration**: Persistent data storage using SQLite.

---

## Tech Stack

* **Frontend**: React.js, Axios, React Router, Vite
* **Backend**: Node.js, Express.js, SQLite
* **State Management**: React `useState` and `useEffect`
* **API**: RESTful API with proper error handling

---

## Project Structure

```
frontend/       # React frontend code
backend/        # Node.js + Express backend
database.db     # SQLite database (backend)
```

---

## Installation & Setup

### Backend

```bash
cd backend
npm install
npm run dev
```

* Runs backend server on: `http://localhost:5000`
* API Endpoints:

  * `GET /api/products` - List products
  * `GET /api/products/:id` - Product details
  * `POST /api/enquiries` - Submit enquiry
  * `GET /api/enquiries` - View all enquiries (admin)

### Frontend

```bash
cd frontend
npm install
npm run dev
```

* Runs frontend on: `http://localhost:5173`
* Connects to backend APIs for product and enquiry management

---

## Highlights & Learning

* Implemented **search and pagination** in React for efficient data handling.
* Developed **RESTful APIs** with Node.js and SQLite.
* Applied **state management** for form handling and API responses.
* Gained experience in **full-stack integration** between frontend and backend.

---

## Author

**Nikhitha Srungaram**

* Email: nikhithasrungaram@gmail.com
* GitHub: https://github.com/nikhithasrungaram 

---

> This project demonstrates clean code structure, REST API best practices, and responsive frontend integration. It is designed to impress recruiters and showcase practical full-stack development skills.
