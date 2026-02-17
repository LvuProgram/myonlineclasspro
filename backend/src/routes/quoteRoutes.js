import express from 'express';
import Quote from '../models/Quote.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

const router = express.Router();

// Create Quote
router.post('/', asyncHandler(async (req, res) => {
  const { fullName, email, phone, subject, customSubject, message } = req.body;

  if (!fullName || !email || !phone || !subject) {
    return res.status(400).json({ message: 'Required fields missing' });
  }

  const quote = new Quote({
    userId: req.body.userId || null,
    fullName,
    email,
    phone,
    subject: subject === 'other' ? customSubject : subject,
    customSubject: subject === 'other' ? customSubject : null,
    message
  });

  await quote.save();

  res.status(201).json({
    success: true,
    message: 'Quote request submitted successfully',
    quote
  });
}));

// Get Quote
router.get('/:id', asyncHandler(async (req, res) => {
  const quote = await Quote.findById(req.params.id);

  if (!quote) {
    return res.status(404).json({ message: 'Quote not found' });
  }

  res.json({ success: true, quote });
}));

// List Quotes (authenticated users only)
router.get('/', authMiddleware, asyncHandler(async (req, res) => {
  const quotes = await Quote.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json({ success: true, quotes });
}));

export default router;
