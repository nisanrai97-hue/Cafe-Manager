import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiMapPin,
  FiStar,
  FiCoffee,
  FiArrowUpRight,
  FiArrowRight,
  FiHeart,
  FiSearch,
} from "react-icons/fi";

import api, { SERVER_URL } from "../services/api";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { isLoggedIn, user } = useAuth();

  const [cafes, setCafes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isOwner = user?.role === "owner" || user?.role === "admin";

  useEffect(() => {
    const fetchCafes = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/cafes?limit=4");
        setCafes(response.data.cafes || []);
      } catch (error) {
        console.error("Error fetching cafes:", error);
        setError("We couldn't load the cafes right now. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCafes();
  }, []);

  // Convert backend image path into a complete URL.
  const getImageUrl = (image) => {
    if (!image) {
      return "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb";
    }

    if (image.startsWith("http")) {
      return image;
    }

    return `${SERVER_URL}${image}`;
  };

  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#292a26]">

      {/* HERO */}
      <section className="px-5 pt-8 sm:px-8 lg:px-12">
        <div className="relative mx-auto min-h-[510px] max-w-[1500px] overflow-hidden bg-[#292a26]">

          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0"
            alt="Warm, welcoming coffee shop interior"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/10" />

          <div className="relative z-10 flex min-h-[510px] items-center px-7 py-16 sm:px-12 lg:px-20">
            <div className="max-w-[620px] text-white">

              <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ded6c8]">
                A little break, a better day
              </p>

              <h1 className="text-[43px] font-semibold leading-[1.12] tracking-tight sm:text-[58px] lg:text-[68px]">
                Find your
                <br />
                kind of coffee place.
              </h1>

              <p className="mt-6 max-w-[430px] text-sm leading-7 text-white/75 sm:text-base">
                From a quiet corner to catch up on work to a table
                worth sharing with friends. Find a cafe that feels right.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">

                <Link
                  to="/cafes"
                  className="inline-flex items-center gap-3 bg-white px-6 py-3.5 text-sm font-semibold text-[#292a26] transition hover:bg-[#e8e5dc]"
                >
                  Explore cafes
                  <FiArrowUpRight size={17} />
                </Link>

                {isOwner ? (
                  <Link
                    to="/add-cafe"
                    className="border border-white/60 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-white hover:text-[#292a26]"
                  >
                    Add a cafe
                  </Link>
                ) : !isLoggedIn ? (
                  <Link
                    to="/register"
                    className="border border-white/60 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-white hover:text-[#292a26]"
                  >
                    Join the community
                  </Link>
                ) : null}

              </div>
            </div>
          </div>

          <div className="absolute bottom-7 right-8 hidden items-center gap-3 text-white/70 lg:flex">
            <span className="h-px w-12 bg-white/60" />
            <span className="text-[10px] uppercase tracking-[0.2em]">
              Made for coffee lovers
            </span>
          </div>
        </div>
      </section>

      {/* POPULAR CAFES */}
      <section className="mx-auto max-w-[1450px] px-5 py-20 sm:px-8 lg:px-12">

        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#888980]">
              Explore the neighbourhood
            </p>

            <h2 className="text-3xl font-semibold tracking-tight sm:text-[36px]">
              Places worth stopping for.
            </h2>

            <p className="mt-3 text-sm text-[#77786f]">
              Take a look at some of the cafes in our collection.
            </p>
          </div>

          <Link
            to="/cafes"
            className="inline-flex w-fit items-center gap-2 border-b border-[#292a26] pb-1 text-sm font-semibold transition hover:text-[#77786f]"
          >
            View all cafes
            <FiArrowRight size={15} />
          </Link>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="animate-pulse">
                <div className="h-[210px] bg-[#e8e8e2]" />
                <div className="mt-4 h-4 w-2/3 bg-[#e8e8e2]" />
                <div className="mt-3 h-3 w-1/2 bg-[#e8e8e2]" />
              </div>
            ))}
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="border border-[#e5e5df] bg-white px-6 py-12 text-center">
            <p className="text-sm text-[#77786f]">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 text-sm font-semibold underline underline-offset-4"
            >
              Try again
            </button>
          </div>
        )}

        {/* CAFE LIST */}
        {!loading && !error && cafes.length > 0 && (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">

            {cafes.map((cafe) => (
              <Link
                key={cafe._id}
                to={`/cafes/${cafe._id}`}
                className="group block"
              >

                <div className="relative h-[215px] overflow-hidden bg-[#e8e8e2]">
                  <img
                    src={getImageUrl(cafe.image)}
                    alt={cafe.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  />

                  <span className="absolute bottom-3 left-3 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#292a26]">
                    Cafe
                  </span>
                </div>

                <div className="pt-4">

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[17px] font-semibold tracking-tight transition group-hover:text-[#77786f]">
                      {cafe.name}
                    </h3>

                    <span className="flex shrink-0 items-center gap-1 text-xs font-medium">
                      <FiStar className="fill-[#292a26]" size={13} />
                      {Number(cafe.rating || 0).toFixed(1)}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-1.5 text-xs text-[#85867e]">
                    <FiMapPin size={13} />
                    <span className="truncate">
                      {[cafe.address, cafe.city].filter(Boolean).join(", ") || "Location not provided"}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#e5e5df] pt-3">
                    <span className="text-[11px] text-[#898a82]">
                      Discover this place
                    </span>

                    <FiArrowUpRight
                      size={16}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>

                </div>
              </Link>
            ))}

          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && cafes.length === 0 && (
          <div className="border border-[#e5e5df] bg-white px-6 py-16 text-center">

            <FiCoffee size={30} className="mx-auto text-[#77786f]" />

            <h3 className="mt-5 text-lg font-semibold">
              No cafes have been added yet.
            </h3>

            <p className="mt-2 text-sm text-[#85867e]">
              The cafe collection is waiting for its first entry.
            </p>

            {isOwner && (
              <Link
                to="/add-cafe"
                className="mt-6 inline-flex items-center gap-2 bg-[#292a26] px-5 py-3 text-sm text-white hover:bg-[#41423d]"
              >
                Add your cafe
                <FiArrowUpRight size={16} />
              </Link>
            )}
          </div>
        )}
      </section>

      {/* ABOUT THE EXPERIENCE */}
      <section className="border-y border-[#e5e5df] bg-[#efefe9]">
        <div className="mx-auto grid max-w-[1450px] grid-cols-1 gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:items-center lg:px-12">

          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#888980]">
              More than just coffee
            </p>

            <h2 className="max-w-[500px] text-3xl font-semibold leading-tight tracking-tight sm:text-[40px]">
              Good places make ordinary days better.
            </h2>

            <p className="mt-5 max-w-[470px] text-sm leading-7 text-[#73746c]">
              Finding a cafe is about more than finding a drink.
              It's about the atmosphere, the people, and the little
              moments that make you want to come back.
            </p>

            <Link
              to="/cafes"
              className="mt-7 inline-flex items-center gap-2 border-b border-[#292a26] pb-1 text-sm font-semibold"
            >
              Find your next favourite
              <FiArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31"
              alt="Coffee being prepared"
              className="h-[230px] w-full object-cover"
            />

            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
              alt="Freshly brewed coffee"
              className="mt-8 h-[230px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="bg-[#292a26] px-5 py-16 text-center text-white sm:px-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
          Your next coffee break starts here
        </p>

        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          There's a place for everyone.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-white/60">
          Browse the cafe collection and find somewhere new to enjoy your day.
        </p>

        <Link
          to="/cafes"
          className="mt-7 inline-flex items-center gap-3 bg-white px-6 py-3.5 text-sm font-semibold text-[#292a26] transition hover:bg-[#e8e5dc]"
        >
          Explore cafes
          <FiArrowUpRight size={16} />
        </Link>
      </section>

    </main>
  );
};

export default Home;
