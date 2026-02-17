import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    trim: true
  },
  subject: {
    type: String,
    required: true
  },
  courseName: {
    type: String,
    required: true,
    trim: true
  },
  serviceType: {
    type: String,
    enum: ['Complete Class', 'Exam Help', 'Assignment'],
    required: true
  },
  details: {
    type: String,
    trim: true
  },
  attachments: [{
    filename: String,
    originalName: String,
    path: String,
    size: Number,
    mimeType: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    },
    cloudinary: {
      publicId: {
        type: String,
        default: null
      },
      secureUrl: {
        type: String,
        default: null
      },
      format: {
        type: String,
        default: null
      }
    }
  }],
  status: {
    type: String,
    enum: ['new', 'reviewed', 'contacted', 'converted', 'rejected'],
    default: 'new'
  },
  notes: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Order', orderSchema);
