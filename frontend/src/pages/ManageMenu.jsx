
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiCoffee,
  FiEye,
  FiEyeOff,
  FiRefreshCw,
} from "react-icons/fi";
import api, { SERVER_URL } from "../services/api";

const ManageMenu = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCafe, setSelectedCafe] = useState("all");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/products/my-products");

      setProducts(response.data.products || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load your menu."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (productId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/products/${productId}`);

      setProducts((prev) =>
        prev.filter((product) => product._id !== productId)
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to delete product."
      );
    }
  };

  const toggleAvailability = async (product) => {
    try {
      const response = await api.put(`/products/${product._id}`, {
        available: !product.available,
      });

      const updatedProduct = response.data.product;

      setProducts((prev) =>
        prev.map((item) =>
          item._id === product._id
            ? { ...item, ...updatedProduct }
            : item
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Failed to update product availability."
      );
    }
  };

  const getImageUrl = (image) => {
    if (!image) return null;

    if (image.startsWith("http")) return image;

    return `${SERVER_URL}${image.startsWith("/") ? "" : "/"}${image}`;
  };

  const cafes = [
    ...new Map(
      products
        .filter((product) => product.cafe)
        .map((product) => [
          product.cafe._id,
          product.cafe,
        ])
    ).values(),
  ];

  const filteredProducts =
    selectedCafe === "all"
      ? products
      : products.filter(
          (product) => product.cafe?._id === selectedCafe
        );

  const availableCount = products.filter(
    (product) => product.available
  ).length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf9f6]">
        <p className="text-gray-500">Loading your menu...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#29251f]">
      <div className="bg-[#28251f] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
          <p className="text-xs uppercase tracking-[0.25em] text-[#d5a879] font-semibold">
            Cafe management
          </p>

          <h1 className="text-3xl md:text-4xl font-semibold mt-3">
            Manage Your Menu
          </h1>

          <p className="text-sm text-[#c9c1b6] mt-3">
            Manage products, prices and availability across your cafes.
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 mb-6">
            {error}
            <button
              onClick={fetchProducts}
              className="underline ml-2"
            >
              Try again
            </button>
          </div>
        )}

        {/* SUMMARY */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-white border border-[#e9e5de] p-6">
            <p className="text-sm text-gray-500">Total Products</p>
            <h2 className="text-3xl font-semibold mt-2">
              {products.length}
            </h2>
          </div>

          <div className="bg-white border border-[#e9e5de] p-6">
            <p className="text-sm text-gray-500">Available Products</p>
            <h2 className="text-3xl font-semibold text-green-700 mt-2">
              {availableCount}
            </h2>
          </div>

          <div className="bg-white border border-[#e9e5de] p-6">
            <p className="text-sm text-gray-500">Unavailable Products</p>
            <h2 className="text-3xl font-semibold text-red-600 mt-2">
              {products.length - availableCount}
            </h2>
          </div>
        </div>

        {/* ACTION BAR */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
          <div>
            <h2 className="text-xl font-semibold">
              Your Products
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {filteredProducts.length} products found
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={fetchProducts}
              className="border border-[#ddd5ca] px-4 py-3 flex items-center gap-2 text-sm hover:bg-white"
            >
              <FiRefreshCw />
              Refresh
            </button>

            <Link
              to="/add-product"
              className="bg-[#79583d] text-white px-5 py-3 flex items-center gap-2 text-sm hover:bg-[#60442f]"
            >
              <FiPlus />
              Add Product
            </Link>
          </div>
        </div>

        {/* CAFE FILTER */}
        <div className="mb-8">
          <label className="block text-sm font-medium mb-2">
            Filter by cafe
          </label>

          <select
            value={selectedCafe}
            onChange={(e) => setSelectedCafe(e.target.value)}
            className="w-full sm:w-72 border border-[#e4dfd7] bg-white px-4 py-3 text-sm"
          >
            <option value="all">All Cafes</option>

            {cafes.map((cafe) => (
              <option key={cafe._id} value={cafe._id}>
                {cafe.name}
              </option>
            ))}
          </select>
        </div>

        {/* PRODUCT LIST */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-[#e9e5de] p-10 text-center">
            <FiCoffee className="text-5xl text-[#98714e] mx-auto mb-4" />

            <h3 className="text-xl font-semibold">
              No products found
            </h3>

            <p className="text-gray-500 text-sm mt-2 mb-6">
              Start building your cafe menu by adding your first product.
            </p>

            <Link
              to="/add-product"
              className="inline-flex items-center gap-2 bg-[#79583d] text-white px-6 py-3 text-sm"
            >
              <FiPlus />
              Add Your First Product
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="bg-white border border-[#e9e5de] overflow-hidden"
              >
                {/* IMAGE */}
                <div className="h-52 bg-[#f0ebe3] relative">
                  {product.image ? (
                    <img
                      src={getImageUrl(product.image)}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FiCoffee className="text-5xl text-[#98714e]" />
                    </div>
                  )}

                  <span
                    className={`absolute top-3 right-3 text-xs px-3 py-1 ${
                      product.available
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {product.available ? "Available" : "Unavailable"}
                  </span>
                </div>

                {/* DETAILS */}
                <div className="p-5">
                  <p className="text-xs uppercase tracking-wider text-[#98714e] font-semibold">
                    {product.category}
                  </p>

                  <h3 className="text-lg font-semibold mt-2">
                    {product.name}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    {product.cafe?.name || "Cafe"}
                  </p>

                  <p className="text-sm text-gray-500 mt-3 min-h-10">
                    {product.description || "No description provided."}
                  </p>

                  <p className="text-xl font-semibold text-[#79583d] mt-4">
                    Rs. {Number(product.price).toLocaleString("en-NP")}
                  </p>

                  {/* ACTIONS */}
                  <div className="border-t border-[#eeeae3] mt-5 pt-4 flex flex-wrap gap-2">
                    <Link
                      to={`/edit-product/${product._id}`}
                      className="flex-1 flex justify-center items-center gap-2 border border-[#ddd5ca] py-2 text-sm hover:bg-[#faf9f6]"
                    >
                      <FiEdit />
                      Edit
                    </Link>

                    <button
                      onClick={() => toggleAvailability(product)}
                      className="flex-1 flex justify-center items-center gap-2 border border-[#ddd5ca] py-2 text-sm hover:bg-[#faf9f6]"
                    >
                      {product.available ? (
                        <>
                          <FiEyeOff />
                          Hide
                        </>
                      ) : (
                        <>
                          <FiEye />
                          Show
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => handleDelete(product._id)}
                      className="border border-red-200 text-red-600 px-3 py-2 hover:bg-red-50"
                      title="Delete product"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ManageMenu;
