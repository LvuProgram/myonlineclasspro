import Order from '../models/Order.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinaryUtils.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';
import { verifyTurnstileToken } from '../utils/turnstileUtils.js';

// Submit order form (public endpoint)
export const submitOrder = asyncHandler(async (req, res) => {
  const { fullName, email, phone, subject, courseName, serviceType, details, captchaToken } = req.body;

  // Verify Turnstile CAPTCHA token
  const captchaResult = await verifyTurnstileToken(captchaToken);
  if (!captchaResult.success) {
    return res.status(400).json({
      success: false,
      message: captchaResult.error || 'CAPTCHA verification failed. Please try again.'
    });
  }

  // Validation
  if (!fullName || !email || !subject || !courseName || !serviceType) {
    const missing = [];
    if (!fullName) missing.push('fullName');
    if (!email) missing.push('email');
    if (!subject) missing.push('subject');
    if (!courseName) missing.push('courseName');
    if (!serviceType) missing.push('serviceType');
    return res.status(400).json({
      success: false,
      message: `Please fill all required fields: ${missing.join(', ')}`
    });
  }

  // Create new order
  const newOrder = new Order({
    fullName: fullName.trim(),
    email: email.toLowerCase().trim(),
    phone: phone?.trim() || '',
    subject: subject.trim(),
    courseName: courseName.trim(),
    serviceType: serviceType.trim(),
    details: details?.trim() || '',
    status: 'new'
  });

  // Add attachments if file was uploaded
  if (req.file) {
    try {
      const cloudinaryResult = await uploadToCloudinary(
        req.file.buffer,
        req.file.originalname,
        'orders'
      );

      newOrder.attachments.push({
        filename: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size,
        mimeType: req.file.mimetype,
        cloudinary: {
          publicId: cloudinaryResult.public_id,
          secureUrl: cloudinaryResult.secure_url,
          format: cloudinaryResult.format
        },
        uploadedAt: new Date()
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: 'Failed to upload file to Cloudinary',
        error: error.message
      });
    }
  }

  const savedOrder = await newOrder.save();

  res.status(201).json({
    success: true,
    message: 'Order submitted successfully! We will contact you shortly.',
    orderId: savedOrder._id
  });
});

// Get all orders (admin)
export const getAllOrders = asyncHandler(async (req, res) => {
  const { status, email } = req.query;
  let query = {};

  if (status) query.status = status;
  if (email) query.email = email.toLowerCase();

  const orders = await Order.find(query)
    .sort({ createdAt: -1 })
    .limit(100);

  res.json({
    success: true,
    count: orders.length,
    orders
  });
});

// Get single order
export const getOrderById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const order = await Order.findById(id);

  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    });
  }

  res.json({
    success: true,
    order
  });
});

// Update order status
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status, notes } = req.body;

  if (!status) {
    return res.status(400).json({
      success: false,
      message: 'Status is required'
    });
  }

  const validStatuses = ['new', 'reviewed', 'contacted', 'converted', 'rejected'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Invalid status. Allowed: ${validStatuses.join(', ')}`
    });
  }

  const updatedOrder = await Order.findByIdAndUpdate(
    id,
    {
      status,
      notes: notes || undefined,
      updatedAt: new Date()
    },
    { new: true }
  );

  if (!updatedOrder) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    });
  }

  res.json({
    success: true,
    message: 'Order status updated successfully',
    order: updatedOrder
  });
});

// Get order statistics
export const getOrderStats = asyncHandler(async (req, res) => {
  const total = await Order.countDocuments();
  const byStatus = await Order.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 }
      }
    }
  ]);

  const stats = {
    success: true,
    total,
    byStatus: byStatus.reduce((acc, item) => {
      acc[item._id] = item.count;
      return acc;
    }, {})
  };

  res.json(stats);
});

// Delete order
export const deleteOrder = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const deletedOrder = await Order.findByIdAndDelete(id);

  if (!deletedOrder) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    });
  }

  // Delete all attachments from Cloudinary
  if (deletedOrder.attachments && deletedOrder.attachments.length > 0) {
    for (const attachment of deletedOrder.attachments) {
      if (attachment.cloudinary?.publicId) {
        try {
          await deleteFromCloudinary(attachment.cloudinary.publicId);
        } catch (error) {
          console.error('Error deleting from Cloudinary:', error.message);
        }
      }
    }
  }

  res.json({
    success: true,
    message: 'Order deleted successfully',
    orderId: deletedOrder._id
  });
});
