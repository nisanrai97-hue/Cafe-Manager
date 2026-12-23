
import React from "react";
import { Link } from "react-router-dom";
import {
  FiCoffee,
  FiMapPin,
  FiHeart,
  FiUsers,
  FiArrowUpRight,
} from "react-icons/fi";

const AboutUs = () => {
  return (
    <main className="min-h-screen bg-[#f8f8f5] text-[#252522]">

      {/* HERO SECTION */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 md:py-28">
        <div className="max-w-4xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-[#92938b]">
            A LITTLE ABOUT KATA
          </p>

          <h1 className="text-5xl font-medium leading-[1.12] tracking-tight sm:text-6xl md:text-7xl">
            Good coffee.
            <br />
            Good places.
            <br />
            <span className="text-[#99998e]">
              Better moments.
            </span>
          </h1>

          <div className="mt-10 max-w-xl">
            <p className="text-base leading-8 text-[#77786f] sm:text-lg">
              Finding a cafe should be more than just finding
              a place to drink coffee. It's about discovering
              spaces, creating memories, and finding somewhere
              that feels just right.
            </p>

            <Link
              to="/cafes"
              className="mt-8 inline-flex items-center gap-3 bg-[#252522] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#41423d]"
            >
              Explore cafes
              <FiArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* IMAGE / BRAND STATEMENT */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div
          className="relative flex min-h-[380px] items-end overflow-hidden bg-[#51483d] bg-cover bg-center md:min-h-[520px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(20,20,17,0.65), rgba(20,20,17,0.08)), url('https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1800&q=85')",
          }}
        >
          <div className="max-w-2xl p-8 text-white sm:p-12 md:p-16">
            <p className="mb-5 text-xs uppercase tracking-[0.2em] text-white/70">
              MORE THAN JUST COFFEE
            </p>

            <h2 className="text-3xl font-medium leading-tight sm:text-5xl">
              Every cafe has a story.
              <br />
              Find yours.
            </h2>
          </div>

          <span className="absolute bottom-8 right-8 hidden text-xs uppercase tracking-[0.18em] text-white/80 sm:block">
            Made for cafe lovers
          </span>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 sm:px-8 md:grid-cols-2 md:gap-20 md:py-32">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#92938b]">
            OUR STORY
          </p>

          <h2 className="max-w-lg text-4xl font-medium leading-tight sm:text-5xl">
            A better way to discover your next favourite cafe.
          </h2>
        </div>

        <div className="flex flex-col justify-center gap-5 text-[15px] leading-8 text-[#77786f]">
          <p>
            KATA was created around a simple idea: finding a
            great cafe should be easy, enjoyable, and inspiring.
          </p>

          <p>
            Whether you're looking for a quiet corner to work,
            a comfortable place to catch up with friends, or
            somewhere new to explore, KATA helps you discover
            cafes that match your mood.
          </p>

          <p>
            We bring cafe discovery and convenience together
            in one place, helping people explore different
            spaces and keep track of the places they love.
          </p>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="bg-[#eeeee8] px-5 py-24 sm:px-8 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-14 max-w-xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#92938b]">
              THE KATA EXPERIENCE
            </p>

            <h2 className="text-4xl font-medium leading-tight sm:text-5xl">
              Everything starts with finding the right place.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {/* FEATURE 1 */}
            <div className="bg-[#f8f8f5] p-8 sm:p-10">
              <FiMapPin size={25} className="mb-10 text-[#77786f]" />

              <h3 className="mb-4 text-xl font-medium">
                Discover cafes
              </h3>

              <p className="text-sm leading-7 text-[#77786f]">
                Explore different cafes, discover new places,
                and find a spot that suits your day.
              </p>
            </div>

            {/* FEATURE 2 */}
            <div className="bg-[#f8f8f5] p-8 sm:p-10">
              <FiHeart size={25} className="mb-10 text-[#77786f]" />

              <h3 className="mb-4 text-xl font-medium">
                Save your favourites
              </h3>

              <p className="text-sm leading-7 text-[#77786f]">
                Keep the cafes you love close by and
                revisit your favourite places whenever
                you like.
              </p>
            </div>

            {/* FEATURE 3 */}
            <div className="bg-[#f8f8f5] p-8 sm:p-10">
              <FiUsers size={25} className="mb-10 text-[#77786f]" />

              <h3 className="mb-4 text-xl font-medium">
                Find your space
              </h3>

              <p className="text-sm leading-7 text-[#77786f]">
                From solo coffee breaks to conversations
                with friends, discover places for every
                kind of moment.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 text-center sm:px-8 md:py-32">
        <FiCoffee
          size={30}
          className="mx-auto mb-7 text-[#77786f]"
        />

        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#92938b]">
          YOUR NEXT COFFEE SPOT AWAITS
        </p>

        <h2 className="mx-auto max-w-2xl text-4xl font-medium leading-tight sm:text-6xl">
          Make room for a little coffee break.
        </h2>

        <Link
          to="/cafes"
          className="mt-9 inline-flex items-center gap-3 bg-[#252522] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#41423d]"
        >
          Find your next cafe
          <FiArrowUpRight size={17} />
        </Link>
      </section>

    </main>
  );
};

export default AboutUs;
