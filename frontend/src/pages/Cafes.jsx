import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiMapPin,
  FiStar,
  FiSearch,
  FiArrowRight,
  FiCoffee,
  FiSliders,
  FiRefreshCw,
} from "react-icons/fi";
import api, { SERVER_URL } from "../services/api";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb";

const cities = [
  "Kathmandu",
  "Pokhara",
  "Lalitpur",
  "Bhaktapur",
  "Biratnagar",
  "Birgunj",
  "Bharatpur",
  "Butwal",
  "Dharan",
  "Hetauda",
  "Itahari",
  "Nepalgunj",
];

const Cafes = () => {
  const [cafes, setCafes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [city, setCity] = useState("");
  const [sort, setSort] = useState("createdAt");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [retry, setRetry] = useState(0);

  const getImageUrl = (image) => {
    if (!image) return FALLBACK_IMAGE;

    if (image.startsWith("http")) {
      return image;
    }

    return `${SERVER_URL}${image}`;
  };

  useEffect(() => {
    const fetchCafes = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/cafes", {
          params: {
            name: appliedSearch || undefined,
            city: city || undefined,
            page,
            limit: 8,
            sort,
          },
        });

        setCafes(response.data.cafes || []);
        setTotalPages(response.data.totalPages || 1);
      } catch (err) {
        console.error("Error fetching cafes:", err);
        setError("We couldn't load the cafes. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCafes();
  }, [page, appliedSearch, city, sort, retry]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setAppliedSearch(search.trim());
  };

  const handleCityChange = (e) => {
    setCity(e.target.value);
    setPage(1);
  };

  const handleSortChange = (e) => {
    setSort(e.target.value);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setAppliedSearch("");
    setCity("");
    setSort("createdAt");
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#29251f]">

      {/* PAGE INTRO */}
      <section className="relative overflow-hidden bg-[#28251f] text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
          <p className="text-[#d5a879] text-xs font-semibold tracking-[0.25em] uppercase mb-4">
            Find your next favourite spot
          </p>

          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight max-w-2xl leading-tight">
            Good coffee.
            <br />
            Good places.
            <br />
            Good moments.
          </h1>

          <p className="text-[#d4d0c9] mt-5 max-w-lg text-sm md:text-base leading-7">
            Explore cafes, discover new corners of the city,
            and find a place worth coming back to.
          </p>
        </div>
      </section>

      {/* SEARCH AND FILTERS */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 -mt-7 relative z-10">
        <div className="bg-white border border-[#e9e5de] shadow-sm p-4 md:p-5">

          <form
            onSubmit={handleSearch}
            className="grid grid-cols-1 md:grid-cols-[1fr_220px_200px_auto] gap-3"
          >
            {/* Search */}
            <div className="flex items-center border border-[#e8e4dc] bg-[#faf9f6] px-4 focus-within:border-[#98714e] transition">
              <FiSearch className="text-[#98714e] shrink-0" />

              <input
                type="text"
                placeholder="Search by cafe name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent px-3 py-3 text-sm outline-none placeholder:text-[#aaa49a]"
              />
            </div>

            {/* City */}
            <select
              value={city}
              onChange={handleCityChange}
              className="border border-[#e8e4dc] bg-[#faf9f6] px-4 py-3 text-sm outline-none focus:border-[#98714e]"
            >
              <option value="">All cities</option>

              {cities.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {/* Sorting */}
            <select
              value={sort}
              onChange={handleSortChange}
              className="border border-[#e8e4dc] bg-[#faf9f6] px-4 py-3 text-sm outline-none focus:border-[#98714e]"
            >
              <option value="createdAt">Newest first</option>
              <option value="rating">Highest rated</option>
              <option value="name">Name</option>
            </select>

            <button
              type="submit"
              className="bg-[#79583d] hover:bg-[#60442f] text-white px-6 py-3 text-sm font-medium transition"
            >
              Search
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-4 border-t border-[#f0ede7]">
            <p className="text-xs text-[#89847b] flex items-center gap-2">
              <FiSliders />
              Refine your cafe discovery
            </p>

            {(appliedSearch || city || sort !== "createdAt") && (
              <button
                onClick={clearFilters}
                className="text-xs text-[#79583d] hover:text-[#4f3827] font-medium flex items-center gap-2"
              >
                <FiRefreshCw size={12} />
                Clear filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* CAFE LIST */}
      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-14">

        <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
          <div>
            <p className="text-[#98714e] text-xs font-semibold tracking-[0.2em] uppercase mb-2">
              Explore the collection
            </p>

            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Cafes worth discovering
            </h2>

            <p className="text-sm text-[#89847b] mt-2">
              Find a comfortable place for your next coffee break.
            </p>
          </div>

          <p className="text-xs text-[#89847b]">
            Page {page} of {totalPages}
          </p>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="bg-white border border-[#e9e5de] animate-pulse"
              >
                <div className="h-52 bg-[#eeeae3]" />

                <div className="p-5 space-y-3">
                  <div className="h-4 w-3/4 bg-[#eeeae3]" />
                  <div className="h-3 w-1/2 bg-[#eeeae3]" />
                  <div className="h-3 w-1/3 bg-[#eeeae3]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="bg-white border border-[#e9e5de] p-12 text-center">
            <FiCoffee className="mx-auto text-3xl text-[#98714e] mb-4" />

            <h3 className="text-lg font-semibold">
              Something went wrong
            </h3>

            <p className="text-sm text-[#89847b] mt-2">
              {error}
            </p>

            <button
              onClick={() => setRetry((value) => value + 1)}
              className="mt-6 bg-[#79583d] hover:bg-[#60442f] text-white px-6 py-3 text-sm transition"
            >
              Try again
            </button>
          </div>
        )}

        {/* CAFE GRID */}
        {!loading && !error && cafes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-9">

            {cafes.map((cafe) => (
              <Link
                key={cafe._id}
                to={`/cafes/${cafe._id}`}
                className="group block"
              >
                {/* Image */}
                <div className="relative overflow-hidden bg-[#eeeae3]">
                  <img
                    src={getImageUrl(cafe.image)}
                    alt={cafe.name}
                    loading="lazy"
                    className="w-full h-52 object-cover transition duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />

                  <div className="absolute bottom-3 left-3 bg-white/95 px-3 py-1.5 flex items-center gap-1.5 text-xs">
                    <FiStar className="text-[#bd8b43] fill-[#bd8b43]" />
                    <span className="font-semibold">
                      {Number(cafe.rating || 0).toFixed(1)}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="pt-4">
                  <div className="flex justify-between items-start gap-3">
                    <h3 className="text-lg font-semibold tracking-tight group-hover:text-[#98714e] transition">
                      {cafe.name}
                    </h3>

                    <FiArrowRight className="text-[#98714e] mt-1 shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition" />
                  </div>

                  <p className="flex items-start gap-2 text-sm text-[#89847b] mt-2">
                    <FiMapPin className="text-[#98714e] mt-0.5 shrink-0" />

                    <span>
                      {[cafe.address, cafe.city]
                        .filter(Boolean)
                        .join(", ") || "Location not provided"}
                    </span>
                  </p>

                  <div className="mt-4 border-t border-[#e9e5de] pt-3 flex items-center justify-between">
                    <span className="text-xs text-[#89847b]">
                      Explore cafe
                    </span>

                    <span className="text-xs font-medium text-[#79583d]">
                      View details
                    </span>
                  </div>
                </div>
              </Link>
            ))}

          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && cafes.length === 0 && (
          <div className="bg-white border border-[#e9e5de] py-20 px-5 text-center">
            <FiCoffee className="text-4xl text-[#98714e] mx-auto mb-5" />

            <h3 className="text-xl font-semibold">
              No cafes found
            </h3>

            <p className="text-sm text-[#89847b] mt-2 max-w-sm mx-auto">
              We couldn't find any cafes matching your search.
              Try another name or change your filters.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 text-sm font-medium text-[#79583d] border-b border-[#79583d] pb-1 hover:text-[#4f3827]"
            >
              Show all cafes
            </button>
          </div>
        )}

        {/* PAGINATION */}
        {!loading && !error && totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-14">

            <button
              disabled={page === 1}
              onClick={() => setPage((prev) => prev - 1)}
              className="px-4 py-2.5 border border-[#e8e4dc] bg-white text-sm disabled:opacity-40 hover:bg-[#f2eee8] transition"
            >
              Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((pageNumber) => (
              <button
                key={pageNumber}
                onClick={() => setPage(pageNumber)}
                className={`w-10 h-10 text-sm transition ${
                  page === pageNumber
                    ? "bg-[#79583d] text-white"
                    : "bg-white border border-[#e8e4dc] text-[#51483f] hover:bg-[#f2eee8]"
                }`}
              >
                {pageNumber}
              </button>
            ))}

            <button
              disabled={page === totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="px-4 py-2.5 border border-[#e8e4dc] bg-white text-sm disabled:opacity-40 hover:bg-[#f2eee8] transition"
            >
              Next
            </button>

          </div>
        )}

      </main>
    </div>
  );
};

export default Cafes;
