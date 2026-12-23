
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AddProduct = () => {
  const navigate = useNavigate();

  const [cafes, setCafes] = useState([]);
  const [loadingCafes, setLoadingCafes] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category: "Coffee",
    description: "",
    price: "",
    cafe: "",
    available: true,
  });

  useEffect(() => {
    const fetchMyCafes = async () => {
      try {
        const response = await api.get("/cafes/my-cafes");

        const cafeList =
          response.data.cafes ||
          response.data.myCafes ||
          (Array.isArray(response.data) ? response.data : []);

        setCafes(cafeList);

        if (cafeList.length > 0) {
          setFormData((prev) => ({
            ...prev,
            cafe: cafeList[0]._id,
          }));
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load your cafes."
        );
      } finally {
        setLoadingCafes(false);
      }
    };

    fetchMyCafes();
  }, []);

  // Clean up preview URL when it changes or component unmounts
  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG, or WebP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.cafe) {
      setError("Please select a cafe first.");
      return;
    }

    if (!formData.name.trim()) {
      setError("Please enter a product name.");
      return;
    }

    if (
      formData.price === "" ||
      !Number.isFinite(Number(formData.price)) ||
      Number(formData.price) < 0
    ) {
      setError("Please enter a valid product price.");
      return;
    }

    try {
      setSubmitting(true);

      const productData = new FormData();

      productData.append("name", formData.name.trim());
      productData.append("category", formData.category);
      productData.append("description", formData.description);
      productData.append("price", Number(formData.price));
      productData.append("cafe", formData.cafe);
      productData.append("available", formData.available);

      if (imageFile) {
        productData.append("image", imageFile);
      }

      await api.post("/products", productData);

      setSuccess("Product added successfully!");

      setTimeout(() => {
        navigate("/manage-menu");
      }, 1000);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to add product."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingCafes) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading your cafes...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <p className="text-sm font-semibold text-amber-700">
            CAFE MANAGER
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            Add New Product
          </h1>

          <p className="text-gray-500 mt-2">
            Add a new item to your cafe menu.
          </p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-5">
            {success}
          </div>
        )}

        {cafes.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-8 text-center">
            <h2 className="text-xl font-semibold mb-3">
              You haven't added a cafe yet.
            </h2>

            <p className="text-gray-500 mb-5">
              Add your cafe before creating menu products.
            </p>

            <button
              onClick={() => navigate("/add-cafe")}
              className="bg-amber-700 text-white px-6 py-3 rounded-lg hover:bg-amber-800"
            >
              Add Your Cafe
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl shadow-sm p-6 md:p-8 space-y-5"
          >
            <div>
              <label className="block font-medium mb-2">
                Select Cafe *
              </label>

              <select
                name="cafe"
                value={formData.cafe}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3"
              >
                {cafes.map((cafe) => (
                  <option key={cafe._id} value={cafe._id}>
                    {cafe.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-medium mb-2">
                Product Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Cappuccino"
                minLength={2}
                maxLength={100}
                required
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Category *
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3"
              >
                <option value="Coffee">Coffee</option>
                <option value="Tea">Tea</option>
                <option value="Cold Drinks">Cold Drinks</option>
                <option value="Food">Food</option>
                <option value="Desserts">Desserts</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block font-medium mb-2">
                Price (NPR) *
              </label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g. 250"
                min="0"
                step="0.01"
                required
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your product..."
                maxLength={500}
                rows="4"
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            {/* Product Image Upload */}
            <div>
              <label className="block font-medium mb-2">
                Product Image
              </label>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="w-full border border-gray-300 rounded-lg p-3"
              />

              <p className="text-xs text-gray-500 mt-2">
                JPG, PNG or WebP. Maximum size: 5 MB.
              </p>

              {imagePreview && (
                <div className="mt-4">
                  <img
                    src={imagePreview}
                    alt="Product preview"
                    className="w-48 h-48 object-cover rounded-xl border"
                  />

                  <button
                    type="button"
                    onClick={removeImage}
                    className="block mt-2 text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Remove Image
                  </button>
                </div>
              )}
            </div>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="available"
                checked={formData.available}
                onChange={handleChange}
                className="w-4 h-4"
              />

              <span className="font-medium">
                Product is currently available
              </span>
            </label>

            <div className="flex flex-col sm:flex-row gap-3 pt-3">
              <button
                type="submit"
                disabled={submitting}
                className="bg-amber-700 text-white px-6 py-3 rounded-lg hover:bg-amber-800 disabled:opacity-50"
              >
                {submitting ? "Adding Product..." : "Add Product"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/owner-dashboard")}
                className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AddProduct;
