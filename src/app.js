const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const session = require('express-session');
const booksRouter = require('./routes/books');
const db = require('./db/index');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Database connection
db.query('SELECT NOW()')
  .then(res => console.log('Database time:', res.rows[0]))
  .catch(err => console.error('Database query error:', err));

// Routes
app.use('/books', booksRouter);

// Home route
app.get('/', (req, res) => {
  res.redirect('/books');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});