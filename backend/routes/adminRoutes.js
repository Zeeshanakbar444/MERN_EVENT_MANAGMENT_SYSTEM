import express from 'express';
import {
  getAllUsers,
  getAllEvents,
  deleteUser,
  updateUser,
} from '../controllers/adminController.js';
import { protect, admin } from '../middlewares/auth.js';

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect);
router.use(admin);

router.get('/users', getAllUsers);
router.get('/events', getAllEvents);
router.delete('/users/:id', deleteUser);
router.put('/users/:id', updateUser);

export default router;

