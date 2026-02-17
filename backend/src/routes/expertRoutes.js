import express from 'express';
import User from '../models/User.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

const router = express.Router();

// Get All Experts
router.get('/', asyncHandler(async (req, res) => {
  const experts = await User.find({ role: 'expert' }).select('-password');
  res.json({ success: true, experts });
}));

// Get Expert Details
router.get('/:id', asyncHandler(async (req, res) => {
  const expert = await User.findById(req.params.id).select('-password');

  if (!expert || expert.role !== 'expert') {
    return res.status(404).json({ message: 'Expert not found' });
  }

  res.json({ success: true, expert });
}));

export default router;
