const db = require('../db/index');

// Function to add a new book
exports.addBook = async (req, res) => {
    const { title, author, genre, rating, dateRead, review } = req.body;
    try {
        const result = await db.query(
            'INSERT INTO books (title, author, genre, rating, date_read, review) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [title, author, genre, rating, dateRead, review]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Error adding book:', error);
        res.status(500).json({ error: 'Failed to add book' });
    }
};

// Function to get all books
exports.getBooks = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM books ORDER BY date_read DESC');
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error fetching books:', error);
        res.status(500).json({ error: 'Failed to fetch books' });
    }
};

// Function to update a book
exports.updateBook = async (req, res) => {
    const { id, title, author, genre, rating, dateRead, review } = req.body;
    try {
        const result = await db.query(
            'UPDATE books SET title = $1, author = $2, genre = $3, rating = $4, date_read = $5, review = $6 WHERE id = $7 RETURNING *',
            [title, author, genre, rating, dateRead, review, id]
        );
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Error updating book:', error);
        res.status(500).json({ error: 'Failed to update book' });
    }
};

// Function to delete a book
exports.deleteBook = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM books WHERE id = $1', [id]);
        res.status(204).send();
    } catch (error) {
        console.error('Error deleting book:', error);
        res.status(500).json({ error: 'Failed to delete book' });
    }
};

// Function to share a book via email
exports.shareBook = async (req, res) => {
    const { email, bookId } = req.body;
    try {
        const result = await db.query('SELECT * FROM books WHERE id = $1', [bookId]);
        const book = result.rows[0];
        // Logic to send email (not implemented here)
        res.status(200).json({ message: 'Book shared successfully', book });
    } catch (error) {
        console.error('Error sharing book:', error);
        res.status(500).json({ error: 'Failed to share book' });
    }
};