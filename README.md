# Expense Tracker

A full-stack Expense Tracker application built using React, Node.js,
Express.js, MongoDB, Mongoose, and Axios.

## Features

- Add expenses
- View all expenses
- Delete expenses
- Filter expenses by category
- Calculate total expenses
- Store expenses permanently in MongoDB
- REST API
- React frontend connected to Express backend

## Technologies Used

### Frontend
- React
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- Mongoose
- MongoDB
- CORS
- dotenv
- Nodemon

## Project Structure

```text
expense-tracker/
│
├── server/
│   ├── models/
│   │   └── Expense.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── package.json
└── README.md
