const express = require('express');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

// Placeholder routes - implement controllers as needed
router.get('/', (req, res) => res.json({ message: 'Budgets endpoint' }));
router.post('/', (req, res) => res.json({ message: 'Create budget endpoint' }));
router.get('/:id', (req, res) => res.json({ message: 'Get budget endpoint' }));

module.exports = router;
