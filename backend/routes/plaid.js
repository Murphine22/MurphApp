const express = require('express');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

// Placeholder routes - implement controllers as needed
router.post('/create_link_token', (req, res) => res.json({ message: 'Create Plaid link token endpoint' }));
router.post('/exchange_public_token', (req, res) => res.json({ message: 'Exchange Plaid public token endpoint' }));
router.get('/accounts', (req, res) => res.json({ message: 'Get Plaid accounts endpoint' }));
router.get('/transactions', (req, res) => res.json({ message: 'Sync Plaid transactions endpoint' }));

module.exports = router;
