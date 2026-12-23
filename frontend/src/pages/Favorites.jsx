import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiMapPin,
  FiStar,
  FiHeart,
  FiTrash2,
} from "react-icons/fi";
import api, { SERVER_URL } from "../services/api";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);
  const [error, setError] = useState("");

  // ================= IMAGE URL =================

  const getImageUrl = (image) => {
    if (!image) {
      return "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb";
    }

    if (image.startsWith("http")) {
      return image;
    }

    return `${SERVER_URL}${image}`;
  };

  // ================= GET FAVORITES =================

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/users/favorites");

      console.log("Favorites:", response.data);

      setFavorites(response.data.favorites || []);
    } catch (error) {
      console.error("Error fetching favorites:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load your favorite cafes."
      );
    } finally {
      setLoading(false);
    }
  };

  // ================= REMOVE FAVORITE =================

  const removeFavorite = async (cafeId) => {
    try {
      setRemovingId(cafeId);

      await api.delete(`/users/favorites/${cafeId}`);

      // Remove the cafe from the current page
      setFavorites((currentFavorites) =>
        currentFavorites.filter(
          (cafe) => cafe._id !== cafeId
        )
      );

    } catch (error) {
      console.error("Error removing favorite:", error);

      alert(
        error.response?.data?.message ||
          "Unable to remove favorite."
      );
    } finally {
      setRemovingId(null);
    }
  };

  // ================= FETCH ON PAGE LOAD =================

  useEffect(() => {
    fetchFavorites();
  }, []);

  // ================= LOADING =================

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f5f2] flex items-center justify-center">

        <div className="text-center">

          <div className="animate-spin w-10 h-10 border-4 border-[#e2d5ca] border-t-[#8b4b22] rounded-full mx-auto"></div>

          <p className="mt-4 text-gray-500">
            Loading your favorites...
          </p>

        </div>

      </div>
    );
  }

  // ================= ERROR =================

  if (error) {
    return (
      <div className="min-h-screen bg-[#f8f5f2] flex items-center justify-center px-6">

        <div className="bg-white rounded-xl border border-[#e8e2dc] p-10 text-center max-w-md">

          <div className="text-5xl mb-4">
            ❤️
          </div>

          <h2 className="text-2xl font-bold text-[#24140b]">
            Unable to load favorites
          </h2>

          <p className="text-gray-500 mt-2">
            {error}
          </p>

          <button
            onClick={fetchFavorites}
            className="mt-6 bg-[#8b4b22] text-white px-6 py-3 rounded-md hover:bg-[#a85d2a] transition"
          >
            Try Again
          </button>

        </div>

      </div>
    );
  }

  // ================= MAIN =================

  return (
    <div className="min-h-screen bg-[#f8f5f2]">

      {/* ================= HEADER ================= */}

      <section className="bg-[#24140b] text-white py-12">

        <div className="max-w-7xl mx-auto px-6">

          <p className="text-[#e2a067] font-medium mb-2">
            YOUR COLLECTION
          </p>

          <div className="flex items-center gap-3">

            <FiHeart className="text-[#e2a067] text-3xl" />

            <h1 className="text-4xl md:text-5xl font-bold">
              My Favorites
            </h1>

          </div>

          <p className="text-gray-300 mt-3 max-w-xl">
            Keep track of the cafes you love and
            come back to them anytime.
          </p>

        </div>

      </section>


      {/* ================= CONTENT ================= */}

      <main className="max-w-7xl mx-auto px-6 py-12">

        {/* ================= EMPTY ================= */}

        {favorites.length === 0 && (

          <div className="bg-white rounded-xl border border-[#e8e2dc] py-20 px-6 text-center">

            <div className="w-16 h-16 bg-[#f5eee8] rounded-full flex items-center justify-center mx-auto">

              <FiHeart className="text-[#8b4b22] text-2xl" />

            </div>

            <h2 className="text-2xl font-bold text-[#24140b] mt-5">
              No favorites yet
            </h2>

            <p className="text-gray-500 mt-2">
              Start exploring cafes and save the ones
              you love.
            </p>

            <Link
              to="/cafes"
              className="inline-block mt-6 bg-[#8b4b22] text-white px-6 py-3 rounded-md hover:bg-[#a85d2a] transition"
            >
              Explore Cafes
            </Link>

          </div>

        )}


        {/* ================= FAVORITES ================= */}

        {favorites.length > 0 && (

          <>

            <div className="flex items-center justify-between mb-6">

              <div>

                <h2 className="text-2xl font-bold text-[#24140b]">
                  Saved Cafes
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  {favorites.length}{" "}
                  {favorites.length === 1
                    ? "cafe"
                    : "cafes"}{" "}
                  saved
                </p>

              </div>

            </div>


            {/* ================= GRID ================= */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

              {favorites.map((cafe) => (

                <div
                  key={cafe._id}
                  className="bg-white rounded-xl overflow-hidden border border-[#e8e2dc] shadow-sm hover:shadow-xl transition duration-300"
                >

                  {/* IMAGE */}

                  <Link to={`/cafes/${cafe._id}`}>

                    <div className="overflow-hidden">

                      <img
                        src={getImageUrl(cafe.image)}
                        alt={cafe.name}
                        className="w-full h-[175px] object-cover hover:scale-105 transition duration-500"
                      />

                    </div>

                  </Link>


                  {/* INFORMATION */}

                  <div className="p-4">

                    <div className="flex items-start justify-between gap-2">

                      <Link
                        to={`/cafes/${cafe._id}`}
                        className="text-lg font-bold text-[#24140b] hover:text-[#8b4b22] transition"
                      >
                        {cafe.name}
                      </Link>

                      <FiHeart className="text-red-500 fill-red-500 flex-shrink-0 mt-1" />

                    </div>


                    {/* LOCATION */}

                    <div className="flex items-start gap-1 mt-2 text-sm text-gray-500">

                      <FiMapPin className="text-[#a85d2a] mt-0.5 flex-shrink-0" />

                      <span>
                        {cafe.address}, {cafe.city}
                      </span>

                    </div>


                    {/* RATING */}

                    <div className="flex items-center gap-2 mt-3">

                      <FiStar className="text-[#e6a21a] fill-[#e6a21a]" />

                      <span className="font-semibold text-[#3f3027]">
                        {cafe.rating?.toFixed(1) || "0.0"}
                      </span>

                    </div>


                    {/* REMOVE BUTTON */}

                    <button
                      onClick={() =>
                        removeFavorite(cafe._id)
                      }
                      disabled={
                        removingId === cafe._id
                      }
                      className="w-full mt-4 flex items-center justify-center gap-2 border border-red-300 text-red-500 py-2.5 rounded-lg hover:bg-red-500 hover:text-white transition disabled:opacity-50"
                    >

                      <FiTrash2 />

                      {removingId === cafe._id
                        ? "Removing..."
                        : "Remove Favorite"}

                    </button>

                  </div>

                </div>

              ))}

            </div>

          </>

        )}

      </main>

    </div>
  );
};

export default Favorites;
