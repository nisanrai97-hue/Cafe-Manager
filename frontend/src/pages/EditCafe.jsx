import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiCoffee,
  FiArrowLeft,
  FiUploadCloud,
  FiImage,
  FiX,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";
import api, { SERVER_URL } from "../services/api";

const EditCafe = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    description: "",
    latitude: "",
    longitude: "",
  });

  const [image, setImage] = useState(null);
  const [currentImage, setCurrentImage] = useState("");
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // Fetch existing cafe information
  useEffect(() => {
    const fetchCafe = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/cafes/${id}`);
        const cafe = response.data.cafe || response.data;

        setFormData({
          name: cafe.name || "",
          address: cafe.address || "",
          city: cafe.city || "",
          description: cafe.description || "",
        latitude: cafe.location?.latitude ?? "",
        longitude: cafe.location?.longitude ?? "",
        });

        setCurrentImage(cafe.image || "");
      } catch (err) {
        console.error("Error fetching cafe:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load cafe information."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCafe();
  }, [id]);

  // Clean up preview URL
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "";

    if (
      imagePath.startsWith("http://") ||
      imagePath.startsWith("https://")
    ) {
      return imagePath;
    }

    return `${SERVER_URL}${imagePath}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const selectedImage = e.target.files?.[0];

    if (!selectedImage) return;

    setError("");

    if (!selectedImage.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (selectedImage.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setImage(selectedImage);
    setPreview(URL.createObjectURL(selectedImage));
  };

  const removeNewImage = () => {
    setImage(null);
    setPreview("");

    const input = document.getElementById("cafe-image");
    if (input) input.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.name.trim() || !formData.address.trim() || !formData.city.trim()) {
      setError("Please complete all required fields.");
      return;
    }


    try {
      setUpdating(true);

      // Use FormData so an optional replacement image can be uploaded.
      const data = new FormData();

      data.append("name", formData.name.trim());
      data.append("address", formData.address.trim());
      data.append("city", formData.city.trim());
      data.append("description", formData.description.trim());
      data.append("latitude", String(formData.latitude));
      data.append("longitude", String(formData.longitude));

      if (image) {
        data.append("image", image);
      }

      const response = await api.put(`/cafes/${id}`, data);

      console.log("Cafe updated:", response.data);

      setSuccess("Cafe information updated successfully!");

      setTimeout(() => {
        navigate("/owner-dashboard");
      }, 1200);

    } catch (err) {
      console.error("Error updating cafe:", err);

      setError(
        err.response?.data?.message ||
        "Failed to update cafe. Please try again."
      );
    } finally {
      setUpdating(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center">
        <div className="text-center">
          <FiCoffee className="text-4xl text-[#79583d] mx-auto mb-4 animate-pulse" />
          <p className="text-sm text-[#89847b]">
            Loading cafe information...
          </p>
        </div>
      </div>
    );
  }

  // Error state if cafe cannot be loaded
  if (error && !formData.name) {
    return (
      <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center px-5">
        <div className="max-w-md w-full bg-white border border-[#e9e5de] p-8 text-center">
          <FiAlertCircle className="text-3xl text-red-500 mx-auto mb-4" />

          <h2 className="text-xl font-semibold">
            Unable to load cafe
          </h2>

          <p className="text-sm text-[#89847b] mt-3">
            {error}
          </p>

          <Link
            to="/owner-dashboard"
            className="inline-block mt-6 bg-[#79583d] text-white px-6 py-3 text-sm"
          >
            Back to dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#29251f]">

      {/* HEADER */}
      <div className="bg-[#28251f] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5">

          <Link
            to="/owner-dashboard"
            className="inline-flex items-center gap-2 text-sm text-[#c9c1b6] hover:text-white transition"
          >
            <FiArrowLeft />
            Back to dashboard
          </Link>

          <div className="mt-9 pb-5">
            <p className="text-xs uppercase tracking-[0.25em] text-[#d5a879] font-semibold">
              Cafe management
            </p>

            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mt-3">
              Edit cafe details
            </h1>

            <p className="text-sm text-[#c9c1b6] mt-3 max-w-xl leading-6">
              Keep your cafe information accurate and up to date.
            </p>
          </div>

        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-10">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">

          {/* FORM */}
          <section className="bg-white border border-[#e9e5de]">

            <div className="p-6 sm:p-8 border-b border-[#eeeae3]">
              <div className="flex items-center gap-3">

                <div className="w-11 h-11 bg-[#f0ebe3] flex items-center justify-center">
                  <FiCoffee className="text-[#79583d] text-xl" />
                </div>

                <div>
                  <h2 className="font-semibold text-lg">
                    Cafe information
                  </h2>

                  <p className="text-xs text-[#89847b] mt-1">
                    Update the information customers see.
                  </p>
                </div>

              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 space-y-8"
            >

              {/* MESSAGES */}
              {error && (
                <div className="flex items-start gap-3 bg-red-50 border border-red-100 text-red-700 p-4 text-sm">
                  <FiAlertCircle className="mt-0.5 shrink-0" />
                  {error}
                </div>
              )}

              {success && (
                <div className="flex items-start gap-3 bg-[#f0f5ed] border border-[#dce8d7] text-[#526b4d] p-4 text-sm">
                  <FiCheckCircle className="mt-0.5 shrink-0" />
                  {success}
                </div>
              )}

              {/* BASIC INFORMATION */}
              <div>
                <div className="mb-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#98714e] font-semibold">
                    01 / Basic details
                  </p>

                  <h3 className="text-lg font-semibold mt-2">
                    Update cafe information
                  </h3>
                </div>

                <div className="space-y-5">

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Cafe name *
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      maxLength={100}
                      placeholder="Enter cafe name"
                      className="w-full border border-[#e4dfd7] bg-[#faf9f6] px-4 py-3 text-sm outline-none focus:border-[#98714e] transition"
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
                      rows={5}
                      maxLength={1000}
                      placeholder="Describe your cafe..."
                      className="w-full border border-[#e4dfd7] bg-[#faf9f6] px-4 py-3 text-sm outline-none focus:border-[#98714e] resize-y transition"
                    />

                    <p className="text-right text-xs text-[#89847b] mt-2">
                      {formData.description.length}/1000
                    </p>
                  </div>

                </div>
              </div>

              {/* LOCATION */}
              <div className="border-t border-[#eeeae3] pt-8">

                <div className="mb-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#98714e] font-semibold">
                    02 / Location
                  </p>

                  <h3 className="text-lg font-semibold mt-2">
                    Cafe address
                  </h3>
                </div>

                <div className="space-y-5">

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Address *
                    </label>

                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      placeholder="Enter cafe address"
                      className="w-full border border-[#e4dfd7] bg-[#faf9f6] px-4 py-3 text-sm outline-none focus:border-[#98714e] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      City *
                    </label>

                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Kathmandu"
                      className="w-full border border-[#e4dfd7] bg-[#faf9f6] px-4 py-3 text-sm outline-none focus:border-[#98714e] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Latitude
                    </label>

                    <input
                      type="number"
                      name="latitude"
                      value={formData.latitude}
                      onChange={handleChange}
                      min="-90"
                      max="90"
                      step="any"
                      className="w-full border border-[#e4dfd7] bg-[#faf9f6] px-4 py-3 text-sm outline-none focus:border-[#98714e] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Longitude
                    </label>

                    <input
                      type="number"
                      name="longitude"
                      value={formData.longitude}
                      onChange={handleChange}
                      min="-180"
                      max="180"
                      step="any"
                      className="w-full border border-[#e4dfd7] bg-[#faf9f6] px-4 py-3 text-sm outline-none focus:border-[#98714e] transition"
                    />
                  </div>

                </div>
              </div>

              {/* IMAGE */}
              <div className="border-t border-[#eeeae3] pt-8">

                <div className="mb-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#98714e] font-semibold">
                    03 / Cafe photography
                  </p>

                  <h3 className="text-lg font-semibold mt-2">
                    Cafe image
                  </h3>
                </div>

                {/* CURRENT OR NEW IMAGE PREVIEW */}
                {(preview || currentImage) && (
                  <div className="mb-5">
                    <label className="block text-sm font-medium mb-3">
                      {preview ? "New image preview" : "Current cafe image"}
                    </label>

                    <div className="relative">
                      <img
                        src={preview || getImageUrl(currentImage)}
                        alt={formData.name}
                        className="w-full h-64 object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />

                      {preview && (
                        <span className="absolute bottom-3 left-3 bg-[#28251f] text-white text-xs px-3 py-2">
                          New image selected
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <label
                  htmlFor="cafe-image"
                  className="flex flex-col items-center justify-center min-h-40 border-2 border-dashed border-[#dcd5ca] bg-[#faf9f6] hover:border-[#98714e] transition cursor-pointer px-5 py-7"
                >
                  <FiUploadCloud className="text-3xl text-[#98714e] mb-3" />

                  <p className="font-medium text-sm">
                    {image ? "Choose another image" : "Upload a replacement image"}
                  </p>

                  <p className="text-xs text-[#89847b] mt-2 text-center">
                    JPG, PNG or WebP · Maximum 5 MB
                  </p>

                  {image && (
                    <p className="text-xs text-[#79583d] mt-3">
                      {image.name}
                    </p>
                  )}

                  <input
                    id="cafe-image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>

                {image && (
                  <button
                    type="button"
                    onClick={removeNewImage}
                    className="flex items-center gap-2 text-xs text-red-600 mt-3 hover:text-red-800"
                  >
                    <FiX />
                    Keep current image instead
                  </button>
                )}

                <p className="text-xs text-[#89847b] mt-3">
                  Leave this section unchanged to keep the existing cafe image.
                </p>

              </div>

              {/* ACTION BUTTONS */}
              <div className="border-t border-[#eeeae3] pt-7 flex flex-col sm:flex-row gap-3 sm:justify-between">

                <Link
                  to="/owner-dashboard"
                  className="text-center border border-[#e4dfd7] px-6 py-3 text-sm text-[#6d675e] hover:bg-[#faf9f6] transition"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={updating}
                  className="bg-[#79583d] hover:bg-[#60442f] text-white px-8 py-3 text-sm font-medium transition disabled:opacity-50"
                >
                  {updating ? "Saving changes..." : "Save changes"}
                </button>

              </div>

            </form>
          </section>

          {/* SIDE PANEL */}
          <aside className="space-y-5">

            <div className="bg-[#28251f] text-white p-6">
              <FiCoffee className="text-3xl text-[#d5a879]" />

              <h3 className="text-xl font-semibold mt-5">
                Keep your cafe up to date.
              </h3>

              <p className="text-sm text-[#c9c1b6] leading-7 mt-3">
                Accurate details and good photographs make it easier
                for customers to discover and understand your cafe.
              </p>
            </div>

            <div className="bg-white border border-[#e9e5de] p-6">
              <h3 className="font-semibold">
                Editing checklist
              </h3>

              <ul className="space-y-4 mt-5 text-sm text-[#777168]">

                <li className="flex gap-3">
                  <FiCheckCircle className="text-[#98714e] shrink-0 mt-0.5" />
                  Check the cafe name.
                </li>

                <li className="flex gap-3">
                  <FiCheckCircle className="text-[#98714e] shrink-0 mt-0.5" />
                  Verify the address.
                </li>

                <li className="flex gap-3">
                  <FiCheckCircle className="text-[#98714e] shrink-0 mt-0.5" />
                  Keep the description accurate.
                </li>

                <li className="flex gap-3">
                  <FiCheckCircle className="text-[#98714e] shrink-0 mt-0.5" />
                  Use a clear cafe photograph.
                </li>

              </ul>
            </div>

          </aside>

        </div>
      </main>
    </div>
  );
};

export default EditCafe;
