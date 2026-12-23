
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api, { SERVER_URL } from "../services/api";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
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
    image: "",
    available: true,
  });

  const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http")) return image;

    return `${SERVER_URL}${image.startsWith("/") ? "" : "/"}${image}`;
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const response = await api.get("/products/my-products");

        const products = response.data.products || [];
        const product = products.find((item) => item._id === id);

        if (!product) {
          setError("Product not found or you do not own this product.");
          return;
        }

        setFormData({
          name: product.name || "",
          category: product.category || "Coffee",
          description: product.description || "",
          price: product.price ?? "",
          image: product.image || "",
          available: product.available ?? true,
        });

      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load product."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Clean up temporary image previews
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

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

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

  const removeNewImage = () => {
    setImageFile(null);
    setImagePreview("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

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
      productData.append("available", formData.available);

      // Only send an image if the owner selected a replacement
      if (imageFile) {
        productData.append("image", imageFile);
      }

      await api.put(`/products/${id}`, productData);

      setSuccess("Product updated successfully!");

      setTimeout(() => {
        navigate("/manage-menu");
      }, 1000);

    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update product."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf9f6]">
        Loading product...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] px-5 py-10">
      <div className="max-w-3xl mx-auto">

        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.25em] text-[#98714e] font-semibold">
            Cafe management
          </p>

          <h1 className="text-3xl font-semibold mt-3">
            Edit Product
          </h1>

          <p className="text-gray-500 mt-2">
            Update the details of your menu item.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 mb-5">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 p-4 mb-5">
            {success}
          </div>
        )}

        {formData.name ? (
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#e9e5de] p-6 sm:p-8 space-y-5"
          >

            <div>
              <label className="block text-sm font-medium mb-2">
                Product Name *
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                minLength={2}
                maxLength={100}
                required
                className="w-full border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Category *
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 p-3"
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
              <label className="block text-sm font-medium mb-2">
                Price (NPR) *
              </label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
                className="w-full border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                maxLength={500}
                rows="4"
                className="w-full border border-gray-300 p-3"
              />
            </div>

            {/* Current and new product image */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Product Image
              </label>

              {(imagePreview || formData.image) && (
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-2">
                    {imagePreview ? "New image preview" : "Current image"}
                  </p>

                  <img
                    src={
                      imagePreview ||
                      getImageUrl(formData.image)
                    }
                    alt="Product"
                    className="w-48 h-48 object-cover rounded-lg border"
                  />
                </div>
              )}

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="w-full border border-gray-300 p-3"
              />

              <p className="text-xs text-gray-500 mt-2">
                JPG, PNG or WebP. Maximum size: 5 MB.
                Leave empty to keep the current image.
              </p>

              {imagePreview && (
                <button
                  type="button"
                  onClick={removeNewImage}
                  className="mt-3 text-sm text-red-600 hover:text-red-800"
                >
                  Remove selected image
                </button>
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

              <span className="text-sm font-medium">
                Product is currently available
              </span>
            </label>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#79583d] text-white px-6 py-3 hover:bg-[#60442f] disabled:opacity-50"
              >
                {submitting ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/manage-menu")}
                className="border border-gray-300 px-6 py-3 hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>

          </form>
        ) : (
          <button
            onClick={() => navigate("/manage-menu")}
            className="bg-[#79583d] text-white px-5 py-3"
          >
            Back to Manage Menu
          </button>
        )}
      </div>
    </div>
  );
};

export default EditProduct;
