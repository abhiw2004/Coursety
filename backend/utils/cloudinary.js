const cloudinary = require("cloudinary").v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

function ensureCloudinaryConfigured() {
  const required = [
    "CLOUDINARY_CLOUD_NAME",
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET",
  ];
  const missing = required.filter((name) => !process.env[name]);

  if (missing.length) {
    const error = new Error(
      `Video uploads are not configured. Missing: ${missing.join(", ")}`
    );
    error.status = 503;
    throw error;
  }
}

function uploadVideoInChunks(filePath, options) {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_chunked(filePath, options, (error, result) => {
      if (error) return reject(error);
      resolve(result);
    });
  });
}

function toUploadError(error) {
  const providerStatus = Number(error && (error.http_code || error.statusCode));
  let status = 502;
  let message = "Cloudinary could not upload the video. Please try again.";

  if (providerStatus === 400) {
    status = 400;
    message = error && error.message
      ? `Cloudinary rejected the video: ${error.message}`
      : "Cloudinary rejected the video's format or encoding.";
  } else if (providerStatus === 401 || providerStatus === 403) {
    status = 503;
    message = "Cloudinary credentials are invalid or do not allow video uploads.";
  } else if (providerStatus === 413) {
    status = 413;
    message = "The video exceeds your Cloudinary account's upload-size limit.";
  } else if (providerStatus === 420 || providerStatus === 429) {
    status = 503;
    message = "Cloudinary's upload limit has been reached. Please try again later.";
  }

  const uploadError = new Error(message, { cause: error });
  uploadError.status = status;
  return uploadError;
}

/**
 * Upload video to Cloudinary
 * @param {string} filePath - Path to the video file
 * @param {string} folder - Cloudinary folder name
 * @returns {Promise<Object>} Upload result with secure_url, public_id, duration, etc.
 */
async function uploadVideo(filePath, folder = "coursety/videos") {
  ensureCloudinaryConfigured();

  try {
    // upload_chunked actually applies chunk_size. uploader.upload() sends the
    // entire file in one request and fails for videos above Cloudinary's
    // single-request size limit.
    const result = await uploadVideoInChunks(filePath, {
      resource_type: "video",
      folder: folder,
      chunk_size: 6000000, // 6MB chunks for large files
      eager: [
        { streaming_profile: "hd", format: "m3u8" }, // HLS streaming
      ],
      eager_async: true,
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
      duration: result.duration,
      format: result.format,
      bytes: result.bytes,
    };
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    throw toUploadError(error);
  }
}

/**
 * Delete video from Cloudinary
 * @param {string} publicId - Cloudinary public ID
 * @returns {Promise<Object>} Deletion result
 */
async function deleteVideo(publicId) {
  ensureCloudinaryConfigured();

  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: "video",
    });
    return result;
  } catch (error) {
    console.error("Cloudinary delete error:", error);
    throw new Error("Failed to delete video from Cloudinary");
  }
}

/**
 * Generate signed upload parameters for client-side upload
 * @returns {Object} Signature and upload parameters
 */
function generateUploadSignature() {
  ensureCloudinaryConfigured();

  const timestamp = Math.round(new Date().getTime() / 1000);
  const folder = "coursety/videos";
  
  const signature = cloudinary.utils.api_sign_request(
    {
      timestamp: timestamp,
      folder: folder,
      resource_type: "video",
    },
    process.env.CLOUDINARY_API_SECRET
  );

  return {
    signature,
    timestamp,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    folder,
  };
}

module.exports = {
  uploadVideo,
  deleteVideo,
  generateUploadSignature,
  cloudinary,
};
