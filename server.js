const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;
const file = "books.json";
app.use(express.json());
function read() {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}
function write(data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}
app.get("/books", (req, res) => {
  res.json(read());
});
app.get("/books/available", (req, res) => {
  const books = read().filter(b => b.available);
  res.json(books);
});
app.post("/books", (req, res) => {
  const books = read();
  const newBook = {
    id: books.length ? books[books.length - 1].id + 1 : 1,
    title: req.body.title,
    author: req.body.author,
    available: req.body.available
  };
  books.push(newBook);
  write(books);
  res.json(newBook);
});
app.put("/books/:id", (req, res) => {
  const books = read();
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).send("Book not found");
  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;
  book.available = req.body.available ?? book.available;
  write(books);
  res.json(book);
});
app.delete("/books/:id", (req, res) => {
  const books = read();
  const id = parseInt(req.params.id);
  const newBooks = books.filter(b => b.id !== id);
  write(newBooks);
  res.send("Book deleted");
});
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));