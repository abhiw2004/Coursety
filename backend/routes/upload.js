const express = require("express");
const multer = require("multer");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { authRequired } = require("../middleware/auth");
const { uploadVideo, generateUploadSignature } = require("../utils/cloudinary");

const uploadRouter = express.Router();

// Configure multer for temporary file storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // os.tmpdir() works on Windows as well as Linux deployment hosts.
    cb(null, os.tmpdir());
  },
  filename: function (req, file, cb) {
    const extension = path.extname(file.originalname).toLowerCase();
    cb(null, `${file.fieldname}-${crypto.randomUUID()}${extension}`);
  },
});

const upload = multer({
  storage: storage,
  limits: {
    // Cloudinary's Free plan accepts videos up to 100MB in total, even when
    // the transfer itself is chunked.
    fileSize: 100 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    // Accept video files only
    const allowedTypes = ["video/mp4", "video/webm", "video/ogg", "video/quicktime", "video/x-msvideo"];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      const error = new Error("Only video files are allowed (MP4, WebM, OGG, MOV, AVI)");
      error.status = 400;
      cb(error);
    }
  },
});

// Instructor-only middleware
function instructorRequired(req, res, next) {
  if (!req.user || (req.user.role !== "instructor" && req.user.role !== "admin")) {
    return res.status(403).json({ message: "Instructor access required" });
  }
  next();
}

// Get upload signature for client-side upload
uploadRouter.get("/signature", authRequired, instructorRequired, (req, res, next) => {
  try {
    const params = generateUploadSignature();
    return res.json(params);
  } catch (err) {
    next(err);
  }
});

// Server-side video upload endpoint
uploadRouter.post(
  "/video",
  authRequired,
  instructorRequired,
  upload.single("video"),
  async (req, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No video file uploaded" });
      }

      // Upload to Cloudinary
      const result = await uploadVideo(req.file.path);

      // Clean up temp file
      const fs = require("fs");
      fs.unlink(req.file.path, (err) => {
        if (err) console.error("Failed to delete temp file:", err);
      });

      return res.json({
        message: "Video uploaded successfully",
        video: {
          url: result.url,
          publicId: result.publicId,
          duration: result.duration,
          format: result.format,
          size: result.bytes,
        },
      });
    } catch (err) {
      // Clean up temp file on error
      if (req.file) {
        const fs = require("fs");
        fs.unlink(req.file.path, (unlinkErr) => {
          if (unlinkErr) console.error("Failed to delete temp file:", unlinkErr);
        });
      }
      next(err);
    }
  }
);

// Error handler for multer errors
uploadRouter.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({
        message: "File size too large. Your Cloudinary Free plan allows videos up to 100MB.",
      });
    }
    return res.status(400).json({ message: err.message });
  }
  next(err);
});

module.exports = { uploadRouter };
