const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Database
const db = require("./models");

// Sync database
db.sequelize.sync({ force: false })
  .then(() => {
    console.log("Database synced successfully.");
  })
  .catch((err) => {
    console.log("Failed to sync database: " + err.message);
  });

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/expenses', require('./routes/expenseRoutes'));

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ message: 'Expense Tracker Backend with MySQL is running!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
