const Book = require("../Models/Book");

//Get All Books
const getAllBooks = async (req, res) => {
  try {
    const bookData = await Book.find().sort({ createdAt: -1 });
    res.status(200).json(bookData);
  } catch (error) {
    console.error("Error fetching books: ", error);
    res.status(500).json({ message: "Error fetching books" });
  }
};

//Get One book by ID
const getBook = async (req, res) => {
  try {
    const id = req.params.id;
    const oneBook = await Book.findById({ _id: id });
    if (!oneBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(oneBook);
  } catch (error) {
    console.error("Error fetching book:", error);
    res.status(500).json({ message: "Error fetching book" });
  }
};

//Add new Book
const addBook = async (req, res) => {
  try {
    const { title, author, genre, price, inStock } = req.body;
    const createBook = new Book({ title, author, genre, price, inStock });
    const book = await createBook.save();
    res.status(201).json(book);
  } catch (error) {
    console.error("Error adding book:", error);
    res.status(500).json({ message: "Error adding the book" });
  }
};

//Update the book by ID
const updateBook = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, author, genre, price, inStock } = req.body;
    const updatedBook = await Book.findByIdAndUpdate(
      { _id: id },
      { title, author, genre, price, inStock },
      { new: true }
    );
    if (!updateBook) {
      res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(updatedBook);
  } catch (error) {
    console.error("Error updating book:", error);
    res.status(500).json({ message: "Error updating the book" });
  }
};

//Remove Book by ID
const removeBook = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedBook = await Book.findByIdAndDelete({ _id: id });
    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(deletedBook);
  } catch (error) {
    console.error("Error deleting book:", error);
    res.status(500).json({ message: "Error deleting the book" });
  }
};

module.exports = {
  getAllBooks,
  getBook,
  addBook,
  updateBook,
  removeBook,
};
