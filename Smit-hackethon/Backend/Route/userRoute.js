import express from 'express';
import {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getDoctors,
  updateSubscription
} from '../controllers/UserControllers.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// All routes are protected
router.use(protect);

// Admin only routes
router.get('/', authorize('admin'), getUsers);
router.get('/doctors', getDoctors);
router.get('/:id', getUserById);
router.put('/:id', updateUser);
router.delete('/:id', authorize('admin'), deleteUser);
router.put('/:id/subscription', authorize('admin'), updateSubscription);

export default router;