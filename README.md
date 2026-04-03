# Finance Dashboard Backend

A role-based backend API for a finance dashboard system built with **Node.js**, **Express**, and **MongoDB**.

This project supports:

- User authentication
- Role-based access control
- Financial record management
- Dashboard summary analytics
- Validation and error handling

It is designed as a backend assessment project to demonstrate backend architecture, business logic, access control, and API design.

---

## Features

### 1. Authentication
- User registration
- User login using JWT
- Protected routes using authentication middleware

### 2. Role-Based Access Control (RBAC)
Supports the following roles:

- **viewer** → Can view records and dashboard data
- **analyst** → Can view records and insights
- **admin** → Full access to records and user management

### 3. User Management
- Get all users (admin only)
- Get single user (admin only)
- Update user role/status (admin only)
- Delete user (admin only)

### 4. Financial Records Management
- Create financial records
- View all records
- View single record
- Update record
- Delete record (soft delete)
- Filter records by:
  - type
  - category
  - date range
- Search records
- Pagination support

### 5. Dashboard Summary APIs
- Total income
- Total expenses
- Net balance
- Category-wise totals
- Recent activity
- Monthly trends

### 6. Validation & Error Handling
- Joi-based request validation
- Proper status codes
- Useful error messages

---

## Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**
- **JWT (jsonwebtoken)**
- **bcryptjs**
- **Joi**
- **dotenv**
- **cors**
- **nodemon**

---

## Folder Structure

```bash
finance-dashboard-backend/
│
├── controllers/
│   ├── auth.controller.js
│   ├── dashboard.controller.js
│   ├── record.controller.js
│   └── user.controller.js
│
├── middleware/
│   ├── auth.middleware.js
│   ├── role.middleware.js
│   └── validate.middleware.js
│
├── models/
│   ├── financial.model.js
│   └── user.model.js
│
├── routes/
│   ├── auth.routes.js
│   ├── dashboard.routes.js
│   ├── record.routes.js
│   └── user.routes.js
│
├── validations/
│   ├── auth.validation.js
│   ├── record.validations.js
│   └── user.validations.js
│
├── .env
├── package.json
├── seed.js
├── server.js
└── README.md
