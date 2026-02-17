import FormSubmission from '../models/FormSubmission.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinaryUtils.js';
import { verifyTurnstileToken } from '../utils/turnstileUtils.js';

// Submit CTA Form
export const submitCTAForm = asyncHandler(async (req, res) => {
  const { email, phone, subject, description, deadline, pages, serviceType, captchaToken } = req.body;

  // Verify Turnstile CAPTCHA token
  const captchaResult = await verifyTurnstileToken(captchaToken);
  if (!captchaResult.success) {
    return res.status(400).json({
      success: false,
      message: captchaResult.error || 'CAPTCHA verification failed. Please try again.'
    });
  }

  // Validation
  if (!email || !phone || !subject || !description || !deadline || !serviceType) {
    return res.status(400).json({
      success: false,
      message: 'All required fields must be provided',
      missing: {
        email: !email,
        phone: !phone,
        subject: !subject,
        description: !description,
        deadline: !deadline,
        serviceType: !serviceType,
      }
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email format'
    });
  }

  // Create form submission
  const formSubmission = new FormSubmission({
    email,
    phone,
    subject,
    description,
    deadline,
    pages: pages || 1,
    serviceType,
    fileName: req.file?.originalname || null,
    fileSize: req.file?.size || null
  });

  // Upload file to Cloudinary if present
  if (req.file) {
    try {
      const cloudinaryResult = await uploadToCloudinary(
        req.file.buffer,
        req.file.originalname,
        'forms'
      );

      formSubmission.cloudinary = {
        publicId: cloudinaryResult.public_id,
        secureUrl: cloudinaryResult.secure_url,
        format: cloudinaryResult.format
      };
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: 'Failed to upload file to Cloudinary'
      });
    }
  }

  await formSubmission.save();

  res.status(201).json({
    success: true,
    message: 'Form submitted successfully. Our team will contact you soon.',
    formId: formSubmission._id
  });
});

// Get All Submissions (Admin)
export const getAllSubmissions = asyncHandler(async (req, res) => {
  const { status, serviceType, sortBy } = req.query;
  let query = {};

  if (status) query.status = status;
  if (serviceType) query.serviceType = serviceType;

  const submissions = await FormSubmission.find(query)
    .sort({ [sortBy === 'oldest' ? 'createdAt' : '-createdAt']: -1 });

  res.json({
    success: true,
    count: submissions.length,
    submissions
  });
});

// Get Single Submission
export const getSubmissionById = asyncHandler(async (req, res) => {
  const submission = await FormSubmission.findById(req.params.id);

  if (!submission) {
    return res.status(404).json({
      success: false,
      message: 'Submission not found'
    });
  }

  res.json({
    success: true,
    submission
  });
});

// Update Submission Status
export const updateSubmissionStatus = asyncHandler(async (req, res) => {
  const { status, notes } = req.body;

  if (!status) {
    return res.status(400).json({
      success: false,
      message: 'Status is required'
    });
  }

  const submission = await FormSubmission.findByIdAndUpdate(
    req.params.id,
    {
      status,
      notes: notes || '',
      updatedAt: Date.now()
    },
    { new: true }
  );

  if (!submission) {
    return res.status(404).json({
      success: false,
      message: 'Submission not found'
    });
  }

  res.json({
    success: true,
    message: 'Submission updated successfully',
    submission
  });
});

// Get Statistics
export const getStatistics = asyncHandler(async (req, res) => {
  const total = await FormSubmission.countDocuments();
  const byStatus = await FormSubmission.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 }
      }
    }
  ]);
  const byServiceType = await FormSubmission.aggregate([
    {
      $group: {
        _id: '$serviceType',
        count: { $sum: 1 }
      }
    }
  ]);

  res.json({
    success: true,
    statistics: {
      total,
      byStatus,
      byServiceType
    }
  });
});

// Delete Submission
export const deleteSubmission = asyncHandler(async (req, res) => {
  const submission = await FormSubmission.findByIdAndDelete(req.params.id);

  if (!submission) {
    return res.status(404).json({
      success: false,
      message: 'Submission not found'
    });
  }

  // Delete from Cloudinary if file exists
  if (submission.cloudinary?.publicId) {
    try {
      await deleteFromCloudinary(submission.cloudinary.publicId);
    } catch (error) {
      console.error('Error deleting from Cloudinary:', error.message);
    }
  }

  res.json({
    success: true,
    message: 'Submission deleted successfully'
  });
});
