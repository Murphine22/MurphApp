const express = require('express');
const { protect } = require('../middleware/auth');
const accountController = require('../controllers/accountController');

const router = express.Router();

router.use(protect);

router.get('/', accountController.getAccounts);
router.post('/', accountController.createAccount);
router.get('/:id', accountController.getAccount);
router.patch('/:id', accountController.updateAccount);
router.delete('/:id', accountController.deleteAccount);
router.get('/:id/balance', accountController.getBalance);
router.post('/:id/transfer', accountController.transferFunds);

module.exports = router;
