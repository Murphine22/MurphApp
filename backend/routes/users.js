const express = require('express');
const { protect, restrictTo } = require('../middleware/auth');
const userController = require('../controllers/userController');

const router = express.Router();

// All routes are protected
router.use(protect);

router.get('/me', userController.getMe);
router.patch('/update-me', userController.updateMe);
router.delete('/delete-me', userController.deleteMe);

// Admin only
router.use(restrictTo('admin'));
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUser);
router.patch('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
