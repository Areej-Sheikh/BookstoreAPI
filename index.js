const express = require('express');
require('dotenv').config();

const bookRoutes = require('./routes/bookRoutes');
const morgan = require('morgan');
const app = express();
app.use(morgan('dev'));

// Middleware
app.use(express.json());

// Routes
app.use('/books', bookRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Bookstore API is running' });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});