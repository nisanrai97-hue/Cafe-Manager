
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiMapPin,
  FiStar,
  FiArrowLeft,
  FiUser,
  FiHeart,
  FiSend,
  FiCoffee,
  FiCalendar,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";
import api, { SERVER_URL } from "../services/api";
import { useAuth } from "../context/AuthContext";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb";

const PRODUCT_CATEGORIES = [
  "Coffee",
  "Tea",
  "Cold Drinks",
  "Food",
  "Desserts",
  "Other",
];

const CafeDetails = () => {
  const { id } = useParams();
  const { isLoggedIn, user } = useAuth();

  const [cafe, setCafe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Favorites
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [favoriteMessage, setFavoriteMessage] = useState("");

  // Reviews
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  // Cafe menu
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Review form
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewMessage, setReviewMessage] = useState("");
  const [reviewError, setReviewError] = useState("");

  // Edit review
  const [editingReview, setEditingReview] = useState(null);
  const [editRating, setEditRating] = useState(5);
  const [editComment, setEditComment] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  // Image URL helper
  const getImageUrl = (image) => {
    if (!image) return FALLBACK_IMAGE;

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    return `${SERVER_URL}${image.startsWith("/") ? "" : "/"}${image}`;
  };

  // Fetch cafe details
  const fetchCafe = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/cafes/${id}`);
      setCafe(response.data.cafe);
    } catch (err) {
      console.error("Error fetching cafe:", err);
      setError("Unable to load cafe details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchCafe();
  }, [id]);

  // Fetch reviews
  const fetchReviews = async () => {
    try {
      setReviewsLoading(true);

      const response = await api.get(`/cafes/${id}/reviews`);
      setReviews(response.data.reviews || []);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    } finally {
      setReviewsLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchReviews();
  }, [id]);

  // Fetch cafe menu
  const fetchProducts = async () => {
    try {
      setProductsLoading(true);
      setProductsError("");

      const response = await api.get(`/products/cafe/${id}`);
      setProducts(response.data.products || []);
    } catch (err) {
      console.error("Error fetching cafe menu:", err);
      setProductsError("Unable to load this cafe's menu.");
    } finally {
      setProductsLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchProducts();
  }, [id]);

  // Check favorite status
  useEffect(() => {
    const checkFavorite = async () => {
      if (!isLoggedIn || !id) {
        setIsFavorite(false);
        return;
      }

      try {
        const response = await api.get("/users/favorites");
        const favorites = response.data.favorites || [];

        setIsFavorite(
          favorites.some(
            (favorite) => String(favorite._id) === String(id)
          )
        );
      } catch (err) {
        console.error("Unable to check favorite status:", err);
      }
    };

    checkFavorite();
  }, [isLoggedIn, id]);

  // Toggle favorite
  const handleFavorite = async () => {
    if (!isLoggedIn) {
      setFavoriteMessage("Please login to save this cafe.");
      return;
    }

    try {
      setFavoriteLoading(true);
      setFavoriteMessage("");

      if (isFavorite) {
        await api.delete(`/users/favorites/${cafe._id}`);
        setIsFavorite(false);
        setFavoriteMessage("Removed from your favorites.");
      } else {
        await api.post(`/users/favorites/${cafe._id}`);
        setIsFavorite(true);
        setFavoriteMessage("Added to your favorites.");
      }
    } catch (err) {
      setFavoriteMessage(
        err.response?.data?.message || "Unable to update favorites."
      );
    } finally {
      setFavoriteLoading(false);
    }
  };

  // Submit a new review
  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      setReviewError("Please login to write a review.");
      return;
    }

    if (!reviewComment.trim()) {
      setReviewError("Please write a comment.");
      return;
    }

    try {
      setReviewLoading(true);
      setReviewError("");
      setReviewMessage("");

      await api.post(`/cafes/${id}/reviews`, {
        rating: Number(reviewRating),
        comment: reviewComment.trim(),
      });

      setReviewComment("");
      setReviewRating(5);
      setReviewMessage("Your review has been submitted.");

      await Promise.all([fetchReviews(), fetchCafe()]);
    } catch (err) {
      setReviewError(
        err.response?.data?.message || "Unable to submit review."
      );
    } finally {
      setReviewLoading(false);
    }
  };

  // Start editing a review
  const handleEditReview = (review) => {
    setEditingReview(review._id);
    setEditRating(review.rating);
    setEditComment(review.comment);
    setReviewError("");
    setReviewMessage("");
  };

  // Update review
  const handleUpdateReview = async (reviewId) => {
    if (!editComment.trim()) {
      setReviewError("Please write a comment.");
      return;
    }

    try {
      setActionLoading(true);
      setReviewError("");
      setReviewMessage("");

      await api.put(`/reviews/${reviewId}`, {
        rating: Number(editRating),
        comment: editComment.trim(),
      });

      setEditingReview(null);
      setEditComment("");
      setEditRating(5);
      setReviewMessage("Your review has been updated.");

      await Promise.all([fetchReviews(), fetchCafe()]);
    } catch (err) {
      setReviewError(
        err.response?.data?.message || "Unable to update review."
      );
    } finally {
      setActionLoading(false);
    }
  };

  // Delete review
  const handleDeleteReview = async (reviewId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setReviewError("");
      setReviewMessage("");

      await api.delete(`/reviews/${reviewId}`);

      setReviewMessage("Your review has been deleted.");

      await Promise.all([fetchReviews(), fetchCafe()]);
    } catch (err) {
      setReviewError(
        err.response?.data?.message || "Unable to delete review."
      );
    } finally {
      setActionLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-[#e8e1d8] border-t-[#79583d] rounded-full animate-spin mx-auto" />
          <p className="text-sm text-[#89847b] mt-4">
            Preparing cafe details...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !cafe) {
    return (
      <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center px-5">
        <div className="max-w-md bg-white border border-[#e9e5de] p-10 text-center">
          <FiCoffee className="text-4xl text-[#98714e] mx-auto mb-5" />

          <h2 className="text-2xl font-semibold text-[#29251f]">
            Cafe not found
          </h2>

          <p className="text-sm text-[#89847b] mt-3">
            {error || "This cafe may have been removed or is unavailable."}
          </p>

          <Link
            to="/cafes"
            className="inline-flex items-center gap-2 mt-7 bg-[#79583d] text-white px-6 py-3 text-sm hover:bg-[#60442f] transition"
          >
            <FiArrowLeft />
            Back to cafes
          </Link>
        </div>
      </div>
    );
  }

  // Menu category filtering
  const rating = Number(cafe.rating || 0);

  const menuCategories = [
    "All",
    ...PRODUCT_CATEGORIES.filter((category) =>
      products.some((product) => product.category === category)
    ),
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#29251f]">
      {/* Back navigation */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-7">
        <Link
          to="/cafes"
          className="inline-flex items-center gap-2 text-sm text-[#81796f] hover:text-[#79583d] transition"
        >
          <FiArrowLeft />
          Back to cafes
        </Link>
      </div>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-7">
        {/* Main cafe image */}
        <section className="relative h-[300px] sm:h-[400px] md:h-[480px] overflow-hidden bg-[#e9e3d9]">
          <img
            src={getImageUrl(cafe.image)}
            alt={cafe.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 text-white">
            <p className="uppercase tracking-[0.25em] text-xs font-semibold text-[#e4bd94] mb-3">
              Discover this place
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              {cafe.name}
            </h1>

            <p className="flex items-center gap-2 mt-3 text-sm text-white/85">
              <FiMapPin />
              {[cafe.address, cafe.city].filter(Boolean).join(", ")}
            </p>
          </div>
        </section>

        {/* Main information */}
        <section className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 lg:gap-14 mt-10">
          {/* Left column */}
          <div>
            {/* Quick information */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5 border-b border-[#e9e5de] pb-7">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-[#f0ebe3] flex items-center justify-center">
                  <FiStar className="text-[#a97837] text-lg" />
                </div>

                <div>
                  <p className="text-xs text-[#89847b]">Customer rating</p>
                  <p className="font-semibold text-lg">
                    {rating.toFixed(1)}
                    <span className="text-xs text-[#89847b] font-normal">
                      {" "}/ 5
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-[#f0ebe3] flex items-center justify-center">
                  <FiMapPin className="text-[#79583d] text-lg" />
                </div>

                <div>
                  <p className="text-xs text-[#89847b]">Location</p>
                  <p className="font-semibold text-sm">
                    {cafe.city || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-[#f0ebe3] flex items-center justify-center">
                  <FiCoffee className="text-[#79583d] text-lg" />
                </div>

                <div>
                  <p className="text-xs text-[#89847b]">Reviews</p>
                  <p className="font-semibold text-sm">
                    {reviews.length} customer{" "}
                    {reviews.length === 1 ? "review" : "reviews"}
                  </p>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="py-9">
              <p className="text-xs uppercase tracking-[0.2em] text-[#98714e] font-semibold">
                About the place
              </p>

              <h2 className="text-2xl font-semibold mt-3">
                A little about {cafe.name}
              </h2>

              <p className="text-[#777168] leading-8 mt-5 whitespace-pre-line">
                {cafe.description ||
                  "More information about this cafe has not been provided yet."}
              </p>
            </div>

            {/* Cafe menu */}
            <section className="border-t border-[#e9e5de] py-10">
              <div className="mb-8">
                <p className="text-xs uppercase tracking-[0.2em] text-[#98714e] font-semibold">
                  Taste something special
                </p>

                <h2 className="text-2xl font-semibold mt-3">
                  Our Menu
                </h2>

                <p className="text-sm text-[#89847b] mt-2">
                  Explore the drinks and food available at {cafe.name}.
                </p>
              </div>

              {productsLoading ? (
                <div className="py-10 text-center">
                  <div className="w-8 h-8 border-4 border-[#e8e1d8] border-t-[#79583d] rounded-full animate-spin mx-auto" />
                  <p className="text-sm text-[#89847b] mt-3">
                    Loading menu...
                  </p>
                </div>
              ) : productsError ? (
                <div className="bg-white border border-red-100 p-6 text-sm text-red-600">
                  {productsError}
                </div>
              ) : products.length === 0 ? (
                <div className="bg-white border border-[#e9e5de] py-12 px-5 text-center">
                  <FiCoffee className="text-3xl text-[#98714e] mx-auto" />

                  <h3 className="font-semibold text-lg mt-4">
                    Menu coming soon
                  </h3>

                  <p className="text-sm text-[#89847b] mt-2">
                    This cafe hasn't added any products yet.
                  </p>
                </div>
              ) : (
                <div>
                  {/* Category filters */}
                  <div className="flex flex-wrap gap-3 mb-7">
                    {menuCategories.map((category) => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`px-5 py-2.5 text-sm font-medium border transition ${
                          selectedCategory === category
                            ? "bg-[#79583d] text-white border-[#79583d]"
                            : "bg-white text-[#79583d] border-[#e9e5de] hover:bg-[#f0ebe3]"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>

                  {/* Filtered products */}
                  {filteredProducts.length === 0 ? (
                    <div className="bg-white border border-[#e9e5de] py-10 px-5 text-center">
                      <FiCoffee className="text-3xl text-[#98714e] mx-auto" />
                      <p className="text-sm text-[#89847b] mt-3">
                        No products found in this category.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-5">
                      {filteredProducts.map((product) => (
                        <article
                          key={product._id}
                          className="bg-white border border-[#e9e5de] overflow-hidden"
                        >
                          <div className="h-48 bg-[#eee8df] overflow-hidden">
                            <img
                              src={getImageUrl(product.image)}
                              alt={product.name}
                              className="w-full h-full object-cover hover:scale-105 transition duration-300"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = FALLBACK_IMAGE;
                              }}
                            />
                          </div>

                          <div className="p-5">
                            <div className="flex justify-between items-start gap-3">
                              <div>
                                <p className="text-xs uppercase tracking-wider text-[#98714e]">
                                  {product.category}
                                </p>

                                <h3 className="font-semibold text-lg mt-2">
                                  {product.name}
                                </h3>
                              </div>

                              <p className="font-semibold text-[#79583d] whitespace-nowrap">
                                Rs.{" "}
                                {Number(product.price).toLocaleString("en-NP")}
                              </p>
                            </div>

                            {product.description && (
                              <p className="text-sm text-[#89847b] leading-6 mt-3">
                                {product.description}
                              </p>
                            )}

                            <div className="mt-4 pt-4 border-t border-[#eeeae3]">
                              <span className="text-xs font-medium text-green-700">
                                Available
                              </span>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Customer reviews */}
            <section className="border-t border-[#e9e5de] pt-9">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#98714e] font-semibold">
                    From our community
                  </p>

                  <h2 className="text-2xl font-semibold mt-2">
                    Customer reviews
                  </h2>

                  <p className="text-sm text-[#89847b] mt-2">
                    Honest experiences shared by cafe visitors.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <FiStar className="text-[#b9853f] fill-[#b9853f]" />
                  <span className="text-xl font-semibold">
                    {rating.toFixed(1)}
                  </span>
                </div>
              </div>

              {/* Feedback messages */}
              {reviewError && (
                <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 p-3">
                  {reviewError}
                </p>
              )}

              {reviewMessage && (
                <p className="mb-4 text-sm text-[#526b4d] bg-[#f0f5ed] border border-[#dce8d7] p-3">
                  {reviewMessage}
                </p>
              )}

              {/* Write review form */}
              {isLoggedIn ? (
                <form
                  onSubmit={handleSubmitReview}
                  className="bg-white border border-[#e9e5de] p-5 sm:p-7 mb-9"
                >
                  <h3 className="font-semibold text-lg">
                    Share your experience
                  </h3>

                  <p className="text-sm text-[#89847b] mt-1">
                    How was your visit?
                  </p>

                  <div className="flex gap-2 mt-5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        aria-label={`Rate ${star} out of 5`}
                        onClick={() => setReviewRating(star)}
                      >
                        <FiStar
                          size={25}
                          className={
                            star <= reviewRating
                              ? "text-[#b9853f] fill-[#b9853f]"
                              : "text-[#d9d4cb]"
                          }
                        />
                      </button>
                    ))}
                  </div>

                  <textarea
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Tell others what you liked about this cafe..."
                    rows={4}
                    maxLength={500}
                    className="w-full mt-5 bg-[#faf9f6] border border-[#e9e5de] px-4 py-3 text-sm outline-none focus:border-[#98714e] resize-y"
                  />

                  <div className="flex flex-wrap justify-between items-center gap-3 mt-4">
                    <span className="text-xs text-[#89847b]">
                      {reviewComment.length}/500 characters
                    </span>

                    <button
                      type="submit"
                      disabled={reviewLoading}
                      className="inline-flex items-center gap-2 bg-[#79583d] text-white px-5 py-3 text-sm hover:bg-[#60442f] transition disabled:opacity-50"
                    >
                      <FiSend />
                      {reviewLoading ? "Submitting..." : "Submit review"}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="bg-white border border-[#e9e5de] p-6 mb-9">
                  <h3 className="font-semibold">
                    Have you visited this cafe?
                  </h3>

                  <p className="text-sm text-[#89847b] mt-2">
                    Sign in to share your experience with other customers.
                  </p>

                  <Link
                    to="/login"
                    className="inline-block mt-5 bg-[#79583d] text-white px-5 py-3 text-sm hover:bg-[#60442f] transition"
                  >
                    Login to write a review
                  </Link>
                </div>
              )}

              {/* Reviews loading */}
              {reviewsLoading ? (
                <div className="py-10 text-center">
                  <div className="w-8 h-8 border-4 border-[#e8e1d8] border-t-[#79583d] rounded-full animate-spin mx-auto" />
                  <p className="text-sm text-[#89847b] mt-3">
                    Loading customer reviews...
                  </p>
                </div>
              ) : reviews.length === 0 ? (
                <div className="bg-white border border-[#e9e5de] py-12 px-5 text-center">
                  <FiCoffee className="text-3xl text-[#98714e] mx-auto" />

                  <h3 className="font-semibold text-lg mt-4">
                    No reviews yet
                  </h3>

                  <p className="text-sm text-[#89847b] mt-2">
                    Be the first to share your experience.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => {
                    const isReviewAuthor =
                      user &&
                      review.user &&
                      String(review.user._id) === String(user._id);

                    return (
                      <article
                        key={review._id}
                        className="bg-white border border-[#e9e5de] p-5 sm:p-6"
                      >
                        {editingReview === review._id ? (
                          <div>
                            <h3 className="font-semibold">
                              Edit your review
                            </h3>

                            <div className="flex gap-2 mt-4">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  onClick={() => setEditRating(star)}
                                >
                                  <FiStar
                                    size={23}
                                    className={
                                      star <= editRating
                                        ? "text-[#b9853f] fill-[#b9853f]"
                                        : "text-[#d9d4cb]"
                                    }
                                  />
                                </button>
                              ))}
                            </div>

                            <textarea
                              value={editComment}
                              onChange={(e) => setEditComment(e.target.value)}
                              rows={4}
                              maxLength={500}
                              className="w-full mt-4 bg-[#faf9f6] border border-[#e9e5de] px-4 py-3 text-sm outline-none focus:border-[#98714e] resize-y"
                            />

                            <div className="flex gap-3 mt-4">
                              <button
                                type="button"
                                onClick={() => handleUpdateReview(review._id)}
                                disabled={actionLoading}
                                className="bg-[#79583d] text-white px-5 py-2.5 text-sm hover:bg-[#60442f] disabled:opacity-50"
                              >
                                {actionLoading ? "Saving..." : "Save changes"}
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setEditingReview(null);
                                  setReviewError("");
                                }}
                                className="border border-[#e9e5de] px-5 py-2.5 text-sm hover:bg-[#faf9f6]"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#eee8df] text-[#79583d] flex items-center justify-center rounded-full">
                                  <FiUser />
                                </div>

                                <div>
                                  <p className="font-semibold text-sm">
                                    {review.user?.name || "Cafe Customer"}
                                  </p>

                                  <p className="text-xs text-[#89847b] mt-1">
                                    {review.createdAt
                                      ? new Date(review.createdAt).toLocaleDateString()
                                      : ""}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-1 bg-[#faf5eb] px-2.5 py-1">
                                <FiStar
                                  className="text-[#b9853f] fill-[#b9853f]"
                                  size={13}
                                />
                                <span className="text-sm font-semibold">
                                  {review.rating}
                                </span>
                              </div>
                            </div>

                            <p className="text-sm text-[#68635b] leading-7 mt-5">
                              {review.comment}
                            </p>

                            {isReviewAuthor && (
                              <div className="flex gap-5 border-t border-[#eeeae3] mt-5 pt-4">
                                <button
                                  type="button"
                                  onClick={() => handleEditReview(review)}
                                  className="inline-flex items-center gap-2 text-xs font-medium text-[#79583d] hover:text-[#4f3827]"
                                >
                                  <FiEdit2 />
                                  Edit
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleDeleteReview(review._id)}
                                  disabled={actionLoading}
                                  className="inline-flex items-center gap-2 text-xs font-medium text-red-600 hover:text-red-800 disabled:opacity-50"
                                >
                                  <FiTrash2 />
                                  Delete
                                </button>
                              </div>
                            )}
                          </>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {/* Right sidebar */}
          <aside>
            <div className="bg-white border border-[#e9e5de] p-6 lg:sticky lg:top-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#98714e] font-semibold">
                The details
              </p>

              <h2 className="text-xl font-semibold mt-3">
                Cafe information
              </h2>

              <div className="mt-7 space-y-6">
                <div className="flex items-start gap-3">
                  <FiMapPin className="text-[#98714e] mt-1 shrink-0" />

                  <div>
                    <p className="text-xs text-[#89847b]">Address</p>
                    <p className="text-sm leading-6 mt-1">
                      {cafe.address || "Address not provided"}
                    </p>
                    {cafe.city && (
                      <p className="text-sm text-[#89847b]">
                        {cafe.city}
                      </p>
                    )}
                  </div>
                </div>

                {cafe.owner && (
                  <div className="flex items-start gap-3">
                    <FiUser className="text-[#98714e] mt-1 shrink-0" />

                    <div>
                      <p className="text-xs text-[#89847b]">Added by</p>
                      <p className="text-sm font-medium mt-1">
                        {cafe.owner.name || "Cafe Owner"}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <FiCalendar className="text-[#98714e] mt-1 shrink-0" />

                  <div>
                    <p className="text-xs text-[#89847b]">Listed on</p>
                    <p className="text-sm font-medium mt-1">
                      {cafe.createdAt
                        ? new Date(cafe.createdAt).toLocaleDateString()
                        : "Recently"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#e9e5de] mt-7 pt-6">
                <button
                  type="button"
                  onClick={handleFavorite}
                  disabled={favoriteLoading}
                  className={`w-full flex items-center justify-center gap-2 py-3 text-sm font-medium transition disabled:opacity-50 ${
                    isFavorite
                      ? "bg-[#79583d] text-white hover:bg-[#60442f]"
                      : "border border-[#79583d] text-[#79583d] hover:bg-[#79583d] hover:text-white"
                  }`}
                >
                  <FiHeart className={isFavorite ? "fill-current" : ""} />

                  {favoriteLoading
                    ? "Updating..."
                    : isFavorite
                      ? "Saved to favorites"
                      : "Add to favorites"}
                </button>

                {favoriteMessage && (
                  <p className="text-xs text-center text-[#79583d] mt-3">
                    {favoriteMessage}
                  </p>
                )}

                {!isLoggedIn && (
                  <p className="text-xs text-center text-[#89847b] mt-3">
                    Login to save this cafe.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
};

export default CafeDetails;
