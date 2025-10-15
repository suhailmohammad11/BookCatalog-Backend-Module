const express = require("express");

const router = express.Router();
const authMiddleware = require("../Middleware/authMiddleware");
const {
  getAllBooks,
  getBook,
  addBook,
  updateBook,
  removeBook,
} = require("../Controllers/bookController");

router.get("/", getAllBooks);
router.get("/:id", getBook);
router.post("/", authMiddleware, addBook);
router.put("/:id", authMiddleware, updateBook);
router.delete("/:id", authMiddleware, removeBook);

module.exports = router;
