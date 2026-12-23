
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiPlus,
  FiMapPin,
  FiStar,
  FiEdit2,
  FiTrash2,
  FiExternalLink,
  FiCoffee,
  FiRefreshCw,
} from "react-icons/fi";
import api, { SERVER_URL } from "../services/api";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb";

const MyCafes = () => {
  const [cafes, setCafes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const getImageUrl = (image) => {
    if (!image) return FALLBACK_IMAGE;
    if (image.startsWith("http")) return image;
    return `${SERVER_URL}${image}`;
  };

  const fetchMyCafes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/cafes/my-cafes");
      setCafes(response.data.cafes || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load your cafes."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyCafes();
  }, []);

  const handleDelete = async (cafe) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${cafe.name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(cafe._id);
      setError("");

      await api.delete(`/cafes/${cafe._id}`);

      setCafes((current) =>
        current.filter((item) => item._id !== cafe._id)
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete cafe."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section>
      {/* SECTION HEADER */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#98714e]">
            Your listings
          </p>

          <h2 className="text-2xl font-semibold tracking-tight text-[#29251f]">
            My Cafes
          </h2>

          <p className="mt-1 text-sm text-[#89847b]">
            Manage the cafes you have added.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {!loading && (
            <span className="text-xs text-[#89847b]">
              {cafes.length} {cafes.length === 1 ? "cafe" : "cafes"}
            </span>
          )}

          <Link
            to="/add-cafe"
            className="inline-flex items-center gap-2 bg-[#79583d] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#60442f]"
          >
            <FiPlus size={17} />
            Add New Cafe
          </Link>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p>{error}</p>

          <button
            onClick={fetchMyCafes}
            className="inline-flex items-center gap-2 font-medium"
          >
            <FiRefreshCw size={14} />
            Try again
          </button>
        </div>
      )}

      {/* LOADING */}
      {loading && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="animate-pulse border border-[#e9e5de] bg-white"
            >
              <div className="h-48 bg-[#eeeae3]" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-2/3 bg-[#eeeae3]" />
                <div className="h-3 w-1/2 bg-[#eeeae3]" />
                <div className="h-9 bg-[#eeeae3]" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && !error && cafes.length === 0 && (
        <div className="border border-dashed border-[#dcd6cc] bg-white px-5 py-16 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#f3eee8] text-[#79583d]">
            <FiCoffee size={25} />
          </div>

          <h3 className="text-lg font-semibold text-[#29251f]">
            No cafes added yet
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#89847b]">
            Your cafe listings will appear here. Add your first cafe
            to start building your collection.
          </p>

          <Link
            to="/add-cafe"
            className="mt-6 inline-flex items-center gap-2 bg-[#79583d] px-5 py-3 text-sm font-medium text-white hover:bg-[#60442f]"
          >
            <FiPlus size={16} />
            Add Your First Cafe
          </Link>
        </div>
      )}

      {/* CAFE CARDS */}
      {!loading && !error && cafes.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {cafes.map((cafe) => (
            <article
              key={cafe._id}
              className="group overflow-hidden border border-[#e9e5de] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-48 overflow-hidden bg-[#eeeae3]">
                <img
                  src={getImageUrl(cafe.image)}
                  alt={cafe.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />

                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/95 px-3 py-1.5 text-xs font-semibold">
                  <FiStar className="fill-[#bd8b43] text-[#bd8b43]" />
                  {Number(cafe.rating || 0).toFixed(1)}
                </div>
              </div>

              <div className="p-5">
                <h3 className="truncate text-lg font-semibold text-[#29251f]">
                  {cafe.name}
                </h3>

                <p className="mt-2 flex items-start gap-2 text-sm leading-5 text-[#89847b]">
                  <FiMapPin className="mt-0.5 shrink-0 text-[#98714e]" />
                  <span>
                    {[cafe.address, cafe.city]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                </p>

                <div className="mt-5 grid grid-cols-3 border-t border-[#eeeae3] pt-4 text-center">
                  <Link
                    to={`/cafes/${cafe._id}`}
                    className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#777168] transition hover:text-[#79583d]"
                  >
                    <FiExternalLink size={14} />
                    View
                  </Link>

                  <Link
                    to={`/edit-cafe/${cafe._id}`}
                    className="flex items-center justify-center gap-1.5 border-x border-[#eeeae3] text-xs font-medium text-[#777168] transition hover:text-[#79583d]"
                  >
                    <FiEdit2 size={14} />
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(cafe)}
                    disabled={deletingId === cafe._id}
                    className="flex items-center justify-center gap-1.5 text-xs font-medium text-red-600 transition hover:text-red-800 disabled:opacity-50"
                  >
                    <FiTrash2 size={14} />
                    {deletingId === cafe._id ? "Deleting" : "Delete"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default MyCafes;
