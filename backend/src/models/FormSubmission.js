import mongoose from 'mongoose';

const formSubmissionSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  deadline: {
    type: Date,
    required: true
  },
  pages: {
    type: Number,
    required: true,
    default: 1
  },
  serviceType: {
    type: String,
    enum: ['writing', 'technical', 'onlineClass'],
    required: true
  },
  fileName: {
    type: String,
    default: null
  },
  filePath: {
    type: String,
    default: null
  },
  fileSize: {
    type: Number,
    default: null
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
  },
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

export default mongoose.model('FormSubmission', formSubmissionSchema);
