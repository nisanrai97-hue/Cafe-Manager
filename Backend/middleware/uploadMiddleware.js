import multer from "multer";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

export const uploadDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "uploads"
);
fs.mkdirSync(uploadDir, { recursive: true });

const allowedTypes = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),

  // Never trust the original name or extension
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + crypto.randomUUID() + allowedTypes[file.mimetype]);
  },
});

const fileFilter = (req, file, cb) => {
  if (!Object.hasOwn(allowedTypes, file.mimetype)) {
    const error = new Error("Only JPG, PNG and WebP images are allowed");
    error.statusCode = 400;
    return cb(error);
  }
  cb(null, true);
};

const multerUpload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
});

const upload = {
  single: (field) => [
    multerUpload.single(field),
    // Remove the saved file if the request fails later
    (req, res, next) => {
      res.on("finish", () => {
        if (req.file && res.statusCode >= 400) {
          fs.unlink(req.file.path, () => {});
        }
      });
      next();
    },
  ],
};

export default upload;
