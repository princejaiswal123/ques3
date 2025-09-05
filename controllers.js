const { read, write } = require('./model');

let nextId = 1;
   function getNextId() {
      const books = read();
  if (books.length) nextId = Math.max(...books.map(b => b.id)) + 1;
}
  exports.getAllBooks = (req, res) => res.json(read());
     exports.addBook = (req, res) => {
    const books = read();
  const book = { ...req.body, id: nextId++, status: 'available' };
    books.push(book);
  write(books);
  res.status(201).json(book);
};

exports.updateBook = (req, res) => {
  const books = read();
  const index = books.findIndex(b => b.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Book not found' });
  books[index] = { ...books[index], ...req.body };
  write(books);
  res.json(books[index]);
}
exports.deleteBook = (req, res) => {
     const books = read();
    const updated = books.filter(b => b.id != req.params.id);
  write(updated);
  res.status(204).end();
}
exports.getAvailableBooks = (req, res) => {
    const available = read().filter(b => b.status === 'available');
  res.json(available);
}
   exports.borrowBook = (req, res) => {
  const { readerName } = req.body;
    const books = read();
  const book = books.find(b => b.id == req.params.id);

     if (!book || book.status === 'borrowed')
    return res.status(400).json({ error: 'Book not available' });

    book.status = 'borrowed';
     book.borrowedBy = readerName;
     book.borrowedDate = new Date().toISOString().split('T')[0];
  write(books)
  res.json(book)
};
exports.returnBook = (req, res) => {
    const books = read()
  const book = books.find(b => b.id == req.params.id)

  if (!book || book.status !== 'borrowed')
    return res.status(400).json({ error: 'Book not currently borrowed' });
    book.status = 'available'
      delete book.borrowedBy
       delete book.borrowedDate
  write(books);
  res.json(book)
}
getNextId()