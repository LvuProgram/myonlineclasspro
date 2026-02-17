import express from 'express';
import { uploadFilesConfig } from '../config/multerConfig.js';
import {
  submitOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  getOrderStats,
  deleteOrder
} from '../controllers/orderController.js';
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public Routes
// Submit order form (with optional file upload to Cloudinary)
router.post('/submit', uploadFilesConfig.single('attachment'), submitOrder);

// Get order statistics (public for now, can be protected)
router.get('/stats/overview', getOrderStats);

// Admin Routes
// Get all orders with filters
router.get('/list/all', getAllOrders);

// Get single order
router.get('/:id', getOrderById);

// Update order status
router.put('/:id', updateOrderStatus);

// Delete order
router.delete('/:id', deleteOrder);

export default router;
