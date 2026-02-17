export const errorHandler = (err, req, res, next) => {
  console.error('❌ Error Handler:', {
    code: err.code,
    message: err.message,
    status: err.statusCode,
  });

  // Handle multer file size limit exceeded
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({
      success: false,
      message: 'File is too large. Maximum file size allowed is 10 MB.'
    });
  }

  // Handle multer unexpected field
  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    return res.status(400).json({
      success: false,
      message: 'Unexpected file field'
    });
  }

  // Handle other multer errors
  if (err.code === 'LIMIT_PART_COUNT') {
    return res.status(400).json({
      success: false,
      message: 'Too many parts'
    });
  }

  // Handle invalid file type
  if (err.message && err.message.includes('Invalid file type')) {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
