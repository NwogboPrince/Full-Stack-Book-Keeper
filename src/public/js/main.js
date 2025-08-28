document.addEventListener('DOMContentLoaded', () => {
    const bookForm = document.getElementById('book-form');
    const bookList = document.getElementById('book-list');

    // Function to fetch and display books
    const fetchBooks = async () => {
        try {
            const response = await axios.get('/books');
            const books = response.data;
            bookList.innerHTML = '';
            books.forEach(book => {
                const bookItem = document.createElement('li');
                bookItem.innerHTML = `
                    <img src="https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg" alt="${book.title} cover">
                    <strong>${book.title}</strong> by ${book.author} - Rating: ${book.rating}
                    <button onclick="editBook('${book.id}')">Edit</button>
                    <button onclick="deleteBook('${book.id}')">Delete</button>
                `;
                bookList.appendChild(bookItem);
            });
        } catch (error) {
            console.error('Error fetching books:', error);
        }
    };

    // Function to add a new book
    bookForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const formData = new FormData(bookForm);
        const bookData = Object.fromEntries(formData.entries());

        try {
            await axios.post('/books', bookData);
            fetchBooks();
            bookForm.reset();
        } catch (error) {
            console.error('Error adding book:', error);
        }
    });

    // Function to delete a book
    window.deleteBook = async (id) => {
        try {
            await axios.delete(`/books/${id}`);
            fetchBooks();
        } catch (error) {
            console.error('Error deleting book:', error);
        }
    };

    // Function to edit a book
    window.editBook = async (id) => {
        // Redirect to edit page or implement inline editing
        window.location.href = `/edit/${id}`;
    };

    // Initial fetch of books
    fetchBooks();
});