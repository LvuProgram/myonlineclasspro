import express from 'express';
import { uploadFilesConfig } from '../config/multerConfig.js';
import { 
  submitCTAForm, 
  getAllSubmissions, 
  getSubmissionById, 
  updateSubmissionStatus,
  getStatistics,
  deleteSubmission
} from '../controllers/formController.js';
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public Routes
// Submit CTA Form (with optional file upload to Cloudinary)
router.post('/submit', uploadFilesConfig.single('file'), submitCTAForm);

// Admin Routes
// Get all submissions with filters
router.get('/', authMiddleware, adminMiddleware, getAllSubmissions);

// Get statistics
router.get('/stats/overview', authMiddleware, adminMiddleware, getStatistics);

// Get single submission
router.get('/:id', authMiddleware, adminMiddleware, getSubmissionById);

// Update submission status
router.put('/:id', authMiddleware, adminMiddleware, updateSubmissionStatus);

// Delete submission
router.delete('/:id', authMiddleware, adminMiddleware, deleteSubmission);

export default router;
