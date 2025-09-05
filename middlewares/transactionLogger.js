module.exports = (action) => {
  return (req, res, next) => {
    const { readerName } = req.body
       const bookId = req.params.id;
     console.log(`[${new Date().toISOString()}] ${readerName} ${action} book ID ${bookId}`);
    next()
  }
}