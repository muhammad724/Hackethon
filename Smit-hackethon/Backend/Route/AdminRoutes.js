import express from "express";
import { getAdminStats, toggleSubscription, getAllUsers } from '../controllers/AdminControllers.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Protect all routes below this line
router.use(protect);
router.use(authorize('admin', 'Admin'));

router.get('/stats', getAdminStats);
router.get('/users', getAllUsers);
router.patch('/upgrade-subscription/:id', toggleSubscription);

export default router;