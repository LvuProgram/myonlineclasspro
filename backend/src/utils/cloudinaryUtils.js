import cloudinary from '../config/cloudinary.js';
import { Readable } from 'stream';

/**
 * Upload a file to Cloudinary
 * @param {Buffer} fileBuffer - The file buffer to upload
 * @param {string} fileName - Original file name
 * @param {string} folder - Cloudinary folder path (e.g., 'forms', 'orders')
 * @returns {Promise<Object>} - Cloudinary response with secure_url and public_id
 */
export const uploadToCloudinary = (fileBuffer, fileName, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.v2.uploader.upload_stream(
      {
        folder: `myonlineclasspro/${folder}`,
        public_id: `${Date.now()}-${fileName.split('.')[0]}`,
        resource_type: 'auto',
        overwrite: false,
        timeout: 60000
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    // Convert buffer to stream and pipe to cloudinary
    Readable.from(fileBuffer).pipe(stream);
  });
};

/**
 * Delete a file from Cloudinary
 * @param {string} publicId - The public ID of the file in Cloudinary
 * @returns {Promise<Object>} - Cloudinary deletion response
 */
export const deleteFromCloudinary = async (publicId) => {
  try {
    const result = await cloudinary.v2.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Error deleting from Cloudinary:', error);
    throw error;
  }
};

/**
 * Get file from Cloudinary by public ID
 * @param {string} publicId - The public ID of the file
 * @returns {Promise<Object>} - File metadata
 */
export const getFileFromCloudinary = async (publicId) => {
  try {
    const result = await cloudinary.v2.api.resource(publicId);
    return result;
  } catch (error) {
    console.error('Error fetching from Cloudinary:', error);
    throw error;
  }
};
