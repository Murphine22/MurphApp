const express = require('express');
const { protect } = require('../middleware/auth');
const transactionController = require('../controllers/transactionController');

const router = express.Router();

router.use(protect);

router.get('/', transactionController.getTransactions);
router.post('/', transactionController.createTransaction);
router.get('/summary', transactionController.getTransactionSummary);
router.get('/:id', transactionController.getTransaction);
router.patch('/:id', transactionController.updateTransaction);
router.delete('/:id', transactionController.deleteTransaction);

module.exports = router;
