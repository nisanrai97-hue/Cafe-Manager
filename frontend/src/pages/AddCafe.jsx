import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiCoffee,
  FiArrowLeft,
  FiUploadCloud,
  FiMapPin,
  FiImage,
  FiX,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";
import api from "../services/api";

const AddCafe = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    description: "",
    latitude: "",
    longitude: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Clean up image preview URL
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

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

  const removeImage = () => {
    setImage(null);
    setPreview("");

    const input = document.getElementById("cafe-image");

    if (input) input.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!image) {
      setError("Please upload a cafe image.");
      return;
    }

    if (
      formData.latitude === "" ||
      formData.longitude === ""
    ) {
      setError("Please provide the cafe's latitude and longitude.");
      return;
    }

    const latitude = Number(formData.latitude);
    const longitude = Number(formData.longitude);

    if (
      !Number.isFinite(latitude) ||
      latitude < -90 ||
      latitude > 90
    ) {
      setError("Latitude must be between -90 and 90.");
      return;
    }

    if (
      !Number.isFinite(longitude) ||
      longitude < -180 ||
      longitude > 180
    ) {
      setError("Longitude must be between -180 and 180.");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append("name", formData.name.trim());
      data.append("address", formData.address.trim());
      data.append("city", formData.city.trim());
      data.append("description", formData.description.trim());
      data.append("latitude", String(latitude));
      data.append("longitude", String(longitude));
      data.append("image", image);

      const response = await api.post("/cafes", data);

      console.log("Cafe created:", response.data);

      setSuccess("Cafe added successfully!");

      setTimeout(() => {
        navigate("/owner-dashboard");
      }, 1200);

    } catch (err) {
      console.error("Error adding cafe:", err);

      setError(
        err.response?.data?.message ||
        "Failed to add cafe. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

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
              Add a new cafe
            </h1>

            <p className="text-sm text-[#c9c1b6] mt-3 max-w-xl leading-6">
              Add your cafe's information and help customers discover
              a new place to enjoy their coffee.
            </p>
          </div>

        </div>
      </div>

      {/* FORM AREA */}
      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-10">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">

          {/* MAIN FORM */}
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
                    Complete the details below.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8">

              {/* ALERTS */}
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

              {/* BASIC DETAILS */}
              <div>
                <div className="mb-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#98714e] font-semibold">
                    01 / Basic details
                  </p>

                  <h3 className="text-lg font-semibold mt-2">
                    Tell us about your cafe
                  </h3>
                </div>

                <div className="space-y-5">

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Cafe name <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. The Coffee House"
                      required
                      maxLength={100}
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
                      placeholder="Tell customers what makes your cafe special..."
                      rows={5}
                      maxLength={1000}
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
                    Where can customers find you?
                  </h3>
                </div>

                <div className="space-y-5">

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Street address <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter complete cafe address"
                      required
                      className="w-full border border-[#e4dfd7] bg-[#faf9f6] px-4 py-3 text-sm outline-none focus:border-[#98714e] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      City <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Kathmandu"
                      required
                      className="w-full border border-[#e4dfd7] bg-[#faf9f6] px-4 py-3 text-sm outline-none focus:border-[#98714e] transition"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Latitude <span className="text-red-500">*</span>
                      </label>

                      <input
                        type="number"
                        name="latitude"
                        value={formData.latitude}
                        onChange={handleChange}
                        placeholder="27.7172"
                        step="any"
                        required
                        className="w-full border border-[#e4dfd7] bg-[#faf9f6] px-4 py-3 text-sm outline-none focus:border-[#98714e] transition"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Longitude <span className="text-red-500">*</span>
                      </label>

                      <input
                        type="number"
                        name="longitude"
                        value={formData.longitude}
                        onChange={handleChange}
                        placeholder="85.3240"
                        step="any"
                        required
                        className="w-full border border-[#e4dfd7] bg-[#faf9f6] px-4 py-3 text-sm outline-none focus:border-[#98714e] transition"
                      />
                    </div>

                  </div>

                  <p className="text-xs text-[#89847b] leading-5">
                    These coordinates can be used to display your cafe on a map.
                  </p>

                </div>
              </div>

              {/* IMAGE UPLOAD */}
              <div className="border-t border-[#eeeae3] pt-8">

                <div className="mb-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#98714e] font-semibold">
                    03 / Cafe photography
                  </p>

                  <h3 className="text-lg font-semibold mt-2">
                    Add a cafe image
                  </h3>
                </div>

                <label
                  htmlFor="cafe-image"
                  className="relative flex flex-col items-center justify-center min-h-48 border-2 border-dashed border-[#dcd5ca] bg-[#faf9f6] hover:border-[#98714e] transition cursor-pointer overflow-hidden"
                >

                  {preview ? (
                    <>
                      <img
                        src={preview}
                        alt="Cafe preview"
                        className="absolute inset-0 w-full h-full object-cover"
                      />

                      <div className="absolute inset-0 bg-black/35" />

                      <div className="relative z-10 text-center text-white">
                        <FiImage className="text-3xl mx-auto mb-2" />

                        <p className="text-sm font-semibold">
                          Change cafe image
                        </p>

                        <p className="text-xs mt-1 text-white/80">
                          {image?.name}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="text-center px-5 py-8">
                      <FiUploadCloud className="text-4xl text-[#98714e] mx-auto mb-3" />

                      <p className="font-medium text-sm">
                        Click to upload an image
                      </p>

                      <p className="text-xs text-[#89847b] mt-2">
                        JPG, PNG or WebP · Maximum 5 MB
                      </p>
                    </div>
                  )}

                  <input
                    id="cafe-image"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>

                {image && (
                  <button
                    type="button"
                    onClick={removeImage}
                    className="flex items-center gap-2 text-xs text-red-600 mt-3 hover:text-red-800"
                  >
                    <FiX />
                    Remove image
                  </button>
                )}

              </div>

              {/* SUBMIT */}
              <div className="border-t border-[#eeeae3] pt-7 flex flex-col sm:flex-row gap-3 sm:justify-between">

                <Link
                  to="/owner-dashboard"
                  className="text-center border border-[#e4dfd7] px-6 py-3 text-sm text-[#6d675e] hover:bg-[#faf9f6] transition"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#79583d] hover:bg-[#60442f] text-white px-8 py-3 text-sm font-medium transition disabled:opacity-50"
                >
                  {loading ? "Adding cafe..." : "Add cafe"}
                </button>

              </div>

            </form>
          </section>

          {/* SIDE INFORMATION */}
          <aside className="space-y-5">

            <div className="bg-[#28251f] text-white p-6">
              <FiCoffee className="text-3xl text-[#d5a879]" />

              <h3 className="text-xl font-semibold mt-5">
                Make your cafe stand out.
              </h3>

              <p className="text-sm text-[#c9c1b6] leading-7 mt-3">
                A clear description, accurate location and good photograph
                help customers understand what makes your cafe special.
              </p>
            </div>

            <div className="bg-white border border-[#e9e5de] p-6">
              <h3 className="font-semibold">
                Before publishing
              </h3>

              <ul className="space-y-4 mt-5 text-sm text-[#777168]">

                <li className="flex gap-3">
                  <FiCheckCircle className="text-[#98714e] shrink-0 mt-0.5" />
                  Use the correct cafe name.
                </li>

                <li className="flex gap-3">
                  <FiCheckCircle className="text-[#98714e] shrink-0 mt-0.5" />
                  Provide an accurate address.
                </li>

                <li className="flex gap-3">
                  <FiCheckCircle className="text-[#98714e] shrink-0 mt-0.5" />
                  Check your map coordinates.
                </li>

                <li className="flex gap-3">
                  <FiCheckCircle className="text-[#98714e] shrink-0 mt-0.5" />
                  Upload a clear cafe photograph.
                </li>

              </ul>
            </div>

          </aside>

        </div>
      </main>
    </div>
  );
};

export default AddCafe;
