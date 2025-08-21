const path = require("path");
const fs = require("fs");
const multer = require("multer");

// Ensure uploads/profile directory exists
const uploadPath = path.join(__dirname, "..", "uploads", "profile");
fs.mkdirSync(uploadPath, { recursive: true });

// Configure storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadPath); // save files in uploads/profile
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

// Make uploadMiddleware a function that takes the field name
const uploadMiddleware = (fieldName) => multer({ storage }).single(fieldName);

module.exports = { uploadMiddleware };
