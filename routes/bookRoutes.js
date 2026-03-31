const express = require('express');
const router = express.Router();
const bookDAO = require('../dao/bookDAO');

// GET all books
router.get('/', async (req, res) => {
  try {
    const books = await bookDAO.getAllBooks();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET book by ID
router.get('/:id', async (req, res) => {
  try {
    const book = await bookDAO.getBookById(req.params.id);

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// CREATE book
router.post('/', async (req, res) => {
  try {
    const { title, author, price } = req.body;

    if (!title || !author || !price) {
      return res.status(400).json({
        error: 'Title, author, and price are required'
      });
    }

    const newBook = await bookDAO.createBook(req.body);
    res.status(201).json(newBook);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// UPDATE book
router.put('/:id', async (req, res) => {
  try {
    const affected = await bookDAO.updateBook(req.params.id, req.body);

    if (affected === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.status(200).json({ message: 'Book updated successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE book
router.delete('/:id', async (req, res) => {
  try {
    const affected = await bookDAO.deleteBook(req.params.id);

    if (affected === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;