import express from "express";
import { createReview,getCafeReviews, updateReview,deleteReview} from "../controllers/reviewController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();



router.post(
  "/cafes/:cafeId/reviews",
  authMiddleware,
  createReview
);
router.get(
  "/cafes/:cafeId/reviews",
  getCafeReviews
);
router.put(
  "/reviews/:reviewId",
  authMiddleware,
  updateReview
);
router.delete(
  "/reviews/:reviewId",
  authMiddleware,
  deleteReview
);

export default router;
