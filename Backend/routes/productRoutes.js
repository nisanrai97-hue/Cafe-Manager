import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
  createProduct,
  getProductsByCafe,
  getMyProducts,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

// Public route: customers can view available products
router.get("/cafe/:cafeId", getProductsByCafe);

// Owner routes
router.get(
  "/my-products",
  authMiddleware,
  roleMiddleware("owner"),
  getMyProducts
);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("owner"),
  upload.single("image"),
  createProduct
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("owner"),
  upload.single("image"),
  updateProduct
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("owner"),
  deleteProduct
);

export default router;