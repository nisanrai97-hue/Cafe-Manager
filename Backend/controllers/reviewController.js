import mongoose from "mongoose";
import Review from "../models/Review.js";
import Cafe from "../models/Cafe.js";

// ==========================================
// UPDATE CAFE RATING
// ==========================================

const updateCafeRating = async (cafeId) => {
    const result = await Review.aggregate([
        {
            $match: {
                cafe: new mongoose.Types.ObjectId(cafeId),
            },
        },
        {
            $group: {
                _id: "$cafe",
                averageRating: {
                    $avg: "$rating",
                },
                totalReviews: {
                    $sum: 1,
                },
            },
        },
    ]);

    if (result.length > 0) {
        await Cafe.findByIdAndUpdate(cafeId, {
            rating: Number(
                result[0].averageRating.toFixed(2)
            ),
        });
    } else {
        await Cafe.findByIdAndUpdate(cafeId, {
            rating: 0,
        });
    }
};


// ==========================================
// CREATE REVIEW
// ==========================================

export const createReview = async (req, res, next) => {
    try {
        const { cafeId } = req.params;
        const { rating, comment } = req.body || {};

        // Check if cafe exists
        const cafe = await Cafe.findById(cafeId);

        if (!cafe) {
            return res.status(404).json({
                message: "Cafe not found",
            });
        }

        if (cafe.owner.toString() === req.user.id) {
            return res.status(403).json({
                message: "You cannot review your own cafe",
            });
        }

        if (await Review.exists({ user: req.user.id, cafe: cafeId })) {
            return res.status(409).json({
                message: "You have already reviewed this cafe",
            });
        }

        // Create review
        const review = await Review.create({
            user: req.user.id,
            cafe: cafeId,
            rating,
            comment,
        });

        // Update cafe rating
        await updateCafeRating(cafeId);

        // Get populated review
        const populatedReview = await Review.findById(
            review._id
        )
            .populate("user", "name email")
            .populate("cafe", "name city");

        res.status(201).json({
            success: true,
            message: "Review created successfully",
            review: populatedReview,
        });

    } catch (error) {
        next(error);
    }
};


// ==========================================
// GET CAFE REVIEWS
// ==========================================

export const getCafeReviews = async (req, res, next) => {
    try {
        const { cafeId } = req.params;

        // Check if cafe exists
        const cafe = await Cafe.findById(cafeId);

        if (!cafe) {
            return res.status(404).json({
                message: "Cafe not found",
            });
        }

        // Get reviews
        const reviews = await Review.find({
            cafe: cafeId,
        })
            .populate("user", "name")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            reviews,
        });

    } catch (error) {
        next(error);
    }
};


// ==========================================
// UPDATE REVIEW
// ==========================================

export const updateReview = async (req, res, next) => {
    try {
        const { reviewId } = req.params;

        // Find review
        const review = await Review.findById(reviewId);

        if (!review) {
            return res.status(404).json({
                message: "Review not found",
            });
        }

        // Check ownership
        if (review.user.toString() !== req.user.id) {
            return res.status(403).json({
                message:
                    "You can only update your own review",
            });
        }

        // Save cafe ID before updating
        const cafeId = review.cafe;

        // Only the rating and comment can be changed
        const { rating, comment } = req.body || {};
        const changes = {};
        if (rating !== undefined) changes.rating = rating;
        if (comment !== undefined) changes.comment = comment;

        // Update review
        const updatedReview =
            await Review.findByIdAndUpdate(
                reviewId,
                changes,
                {
                    new: true,
                    runValidators: true,
                }
            )
                .populate("user", "name")
                .populate("cafe", "name city");

        // Recalculate cafe rating
        await updateCafeRating(cafeId);

        res.status(200).json({
            success: true,
            message: "Review updated successfully",
            review: updatedReview,
        });

    } catch (error) {
        next(error);
    }
};


// ==========================================
// DELETE REVIEW
// ==========================================

export const deleteReview = async (req, res, next) => {
    try {
        const { reviewId } = req.params;

        // Find review
        const review = await Review.findById(reviewId);

        if (!review) {
            return res.status(404).json({
                message: "Review not found",
            });
        }

        // Check ownership
        if (review.user.toString() !== req.user.id) {
            return res.status(403).json({
                message:
                    "You can only delete your own review",
            });
        }

        // Save cafe ID before deleting review
        const cafeId = review.cafe;

        // Delete review
        await Review.findByIdAndDelete(reviewId);

        // Recalculate cafe rating
        await updateCafeRating(cafeId);

        res.status(200).json({
            success: true,
            message: "Review deleted successfully",
        });

    } catch (error) {
        next(error);
    }
};
