const express = require('express');
 const router = express.Router();
    const c = require('./controllers');
   const logger = require('./middlewares/logger');
  const checkReturn = require('./middlewares/returnCheck')
const txnLog = require('./middlewares/transactionLogger')

router.use(logger);
router.get('/admin/books', c.getAllBooks);
 router.post('/admin/books', c.addBook)
router.patch('/admin/books/:id', c.updateBook)
  router.delete('/admin/books/:id', c.deleteBook)
  router.get('/reader/books', c.getAvailableBooks);
router.post('/reader/borrow/:id', txnLog('borrowed'), c.borrowBook);
router.post('/reader/return/:id', checkReturn, txnLog('returned'), c.returnBook)
module.exports = router