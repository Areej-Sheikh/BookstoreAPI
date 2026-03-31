const pool = require('../db/pool');

// Get all books
async function getAllBooks() {
  const [rows] = await pool.query('SELECT * FROM books');
  return rows;
}

// Get book by ID
async function getBookById(id) {
  const [rows] = await pool.query('SELECT * FROM books WHERE id = ?', [id]);
  return rows[0];
}

// Create new book
async function createBook(book) {
  const { title, author, genre, price, stock } = book;

  const [result] = await pool.query(
    'INSERT INTO books (title, author, genre, price, stock) VALUES (?, ?, ?, ?, ?)',
    [title, author, genre, price, stock]
  );

  return { id: result.insertId, ...book };
}

// Update book
async function updateBook(id, book) {
  const { title, author, genre, price, stock } = book;

  const [result] = await pool.query(
    `UPDATE books 
     SET title=?, author=?, genre=?, price=?, stock=? 
     WHERE id=?`,
    [title, author, genre, price, stock, id]
  );

  return result.affectedRows;
}

// Delete book
async function deleteBook(id) {
  const [result] = await pool.query(
    'DELETE FROM books WHERE id = ?',
    [id]
  );

  return result.affectedRows;
}

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};