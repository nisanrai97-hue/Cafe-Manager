import express from "express";

import {
  addFavorite,
  getFavorites,
  removeFavorite,
} from "../controllers/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/favorites/:cafeId",
  authMiddleware,
  addFavorite
);

router.get(
    "/favorites",
    authMiddleware,
    getFavorites
);
router.delete(
  "/favorites/:cafeId",
  authMiddleware,
  removeFavorite
);

export default router;
