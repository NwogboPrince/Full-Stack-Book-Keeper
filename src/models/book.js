const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

const Book = {
    async createBook(title, author, genre, rating, dateRead, review) {
        const query = `
            INSERT INTO books (title, author, genre, rating, date_read, review)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *;
        `;
        const values = [title, author, genre, rating, dateRead, review];
        const result = await pool.query(query, values);
        return result.rows[0];
    },

    async getBooks() {
        const query = 'SELECT * FROM books ORDER BY date_read DESC;';
        const result = await pool.query(query);
        return result.rows;
    },

    async updateBook(id, title, author, genre, rating, dateRead, review) {
        const query = `
            UPDATE books
            SET title = $1, author = $2, genre = $3, rating = $4, date_read = $5, review = $6
            WHERE id = $7
            RETURNING *;
        `;
        const values = [title, author, genre, rating, dateRead, review, id];
        const result = await pool.query(query, values);
        return result.rows[0];
    },

    async deleteBook(id) {
        const query = 'DELETE FROM books WHERE id = $1 RETURNING *;';
        const result = await pool.query(query, [id]);
        return result.rows[0];
    },
};

module.exports = Book;