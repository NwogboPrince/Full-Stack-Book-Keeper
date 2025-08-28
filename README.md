# Book Tracker App

## Overview
The Book Tracker App is a web application that allows users to track non-fiction, love, and romance books they have read. Users can store details about each book, including their ratings, roles, and the dates they read them. The app also allows users to edit or delete entries and share their book lists with friends via email.

## Features
- Add new books to the database
- Update existing book reviews
- Delete book entries
- Sort books by rating and recency
- Fetch book covers using the Open Library Covers API
- User-friendly interface with EJS templating

## Technologies Used
- Node.js
- Express.js
- PostgreSQL
- EJS (Embedded JavaScript)
- Axios for API requests
- HTML, CSS, and JavaScript for frontend development

## Project Setup

### Prerequisites
- Node.js installed on your machine
- PostgreSQL installed and running
- A PostgreSQL database created for the application

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd book-tracker-app
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root directory and add your database connection details:
   ```
   DATABASE_URL=your_database_url
   ```

4. Run the database migrations to set up the schema (if applicable).

### Running the Application
To start the server, run:
```
npm start
```
or for development with auto-reload:
```
npm run dev
```

### Accessing the Application
Open your browser and navigate to `http://localhost:3000` to access the Book Tracker App.

## API Integration
The application integrates with the Open Library Covers API to fetch book covers. Ensure you have internet access for this feature to work.

## Error Handling
The application includes error handling for both server-side operations and API requests. Any relevant errors will be logged to the console and displayed to users when necessary.

## Contribution
Feel free to contribute to this project by submitting issues or pull requests.

## License
This project is licensed under the MIT License.