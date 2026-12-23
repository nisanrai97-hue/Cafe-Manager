import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
  getAllCafes,
  getCafeById,
  createCafe,
  updateCafe,
  deleteCafe,
  getMyCafes,
} from "../controllers/cafeController.js";

const router = express.Router();


// Get all cafes
router.get("/", getAllCafes);


// Get logged-in owner's cafes
router.get(
  "/my-cafes",
  authMiddleware,
  roleMiddleware("owner"),
  getMyCafes
);


// Get cafe by ID
router.get("/:id", getCafeById);


// Create cafe
router.post(
  "/",
  authMiddleware,
  roleMiddleware("owner"),
  upload.single("image"),
  createCafe
);


// Update cafe
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("owner"),
  upload.single("image"),
  updateCafe
);

// Delete cafe
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("owner"),
  deleteCafe
);


export default router;
