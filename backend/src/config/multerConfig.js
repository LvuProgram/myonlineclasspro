import multer from 'multer';

// Use memory storage instead of disk storage
// Files will be uploaded directly to Cloudinary
const memoryStorage = multer.memoryStorage();

export const uploadFilesConfig = multer({
  storage: memoryStorage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedMimes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/zip',
      'text/plain',
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp'
    ];
    
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Allowed: PDF, Word, ZIP, TXT, JPG, PNG, GIF, WebP'));
    }
  }
});
