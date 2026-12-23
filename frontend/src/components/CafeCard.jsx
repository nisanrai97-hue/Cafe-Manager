import { SERVER_URL } from "../services/api";
import React from "react";
import { Link } from "react-router-dom";

const CafeCard = ({ cafe }) => {
  const imageUrl = cafe.image
    ? `${SERVER_URL}${cafe.image}`
    : "https://via.placeholder.com/400x250?text=No+Image";

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      <img
        src={imageUrl}
        alt={cafe.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          {cafe.name}
        </h2>

        <p className="text-gray-600 mb-1">
          📍 {cafe.address}
        </p>

        <p className="text-gray-600 mb-3">
          {cafe.city}
        </p>

        <div className="flex items-center mb-3">
          <span className="text-yellow-500 font-semibold">
            ⭐ {cafe.rating}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {cafe.description}
        </p>

        <Link
          to={`/cafes/${cafe._id}`}
          className="inline-block bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CafeCard;
