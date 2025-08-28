const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');

// Route to get all books
router.get('/', booksController.getBooks);

// Route to add a new book
router.post('/', booksController.addBook);

// Route to edit a book
router.put('/:id', booksController.updateBook);

// Route to delete a book
router.delete('/:id', booksController.deleteBook);

// Route to share a book via email
router.post('/share/:id', booksController.shareBook);

module.exports = router;



