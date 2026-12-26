"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { FormEvent } from "react";

export default function Home() {
  const [location, setLocation] = useState("");
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [radius, setRadius] = useState(5);
  
  type CuisinePreference = "neutral" | "include" | "exclude";
  const cuisineOptions = ["Filipino", "Japanese", "Korean", "Chinese", "Italian", "American", "Thai", "Indian", "Other"];
  const [cuisinePreferences, setCuisinePreferences] = useState<Record<string, CuisinePreference>>({});

  const [budget, setBudget] = useState("Any budget");
  const [cravings, setCravings] = useState("");
  const [dietary, setDietary] = useState("");
  const [message, setMessage] = useState("");


  // LOCATION DETECTION ===============================================================================================================
  function handleCurrentLocation() {
    if (!navigator.geolocation) {
      setMessage("Your browser does not support location detection.");
      return;
    }

    setIsLocating(true);
    setMessage("");

    navigator.geolocation.getCurrentPosition(
      function (position) {
        var latitude = position.coords.latitude;
        var longitude = position.coords.longitude;

        setLocation(
          latitude.toFixed(5) + ", " + longitude.toFixed(5)
        );

        setUseCurrentLocation(true);
        setIsLocating(false);
        setMessage("");
      },
      function () {
        setIsLocating(false);
        setUseCurrentLocation(false);
        setMessage(
          "Location access was unavailable. Please enter your location manually."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  }

  // CUISINE PREFERENCES ===============================================================================================================
  function handleCuisineClick(cuisine: string) {
    setCuisinePreferences((previous) => {
      const current = previous[cuisine] || "neutral";

      var next: CuisinePreference;

      if( current === "neutral") {
        next = "include";
      } else if( current === "include") {
        next = "exclude";
      } else {
        next = "neutral";
      }

      return { ...previous, [cuisine]: next };
    });
  }

  // FORM SUBMISSION ===============================================================================================================
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!location.trim()) {
      setMessage("Please provide a location first.");
      return;
    }

    setMessage(
      "Your preferences are ready! We'll connect the recommendation engine next."
    );

    console.log({
      location,
      useCurrentLocation,
      radius,
      cuisinePreferences,
      budget,
      cravings,
      dietary,
    });
  }

  return (
    <main className="min-h-screen bg-[#F8F8F6] text-[#30343B]">

      {/* Header */}
      <header className="flex flex-col items-center px-6 py-7">
        <h1 className="font-display text-4xl font-bold tracking-normal text-[#E4775C]">
          G Kain?
        </h1>

        <p className="mt-1 text-xs tracking-wide text-[#73777D]">
          Hanap tayo ng swak sa cravings mo!
        </p>
      </header>

      {/* MAIN CONTENT */}
      <section className="mx-auto grid max-w-[1450px] grid-cols-1 gap-7 px-5 pb-12 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">

        {/* LEFT COLUMN: MAP AND LOCATION */}
        <div className="flex flex-col gap-5">

          {/* Combined map and location panel */}
          <div className="overflow-hidden rounded-md border border-[#E6E5E1] bg-white">

            {/* Map */}
            <div className="relative h-[420px] overflow-hidden bg-[#F1F0ED]">

              {/* Map background */}
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "linear-gradient(35deg, transparent 47%, #FFFFFF 48%, #FFFFFF 52%, transparent 53%), linear-gradient(125deg, transparent 47%, #FFFFFF 48%, #FFFFFF 52%, transparent 53%)",
                  backgroundSize: "110px 110px",
                }}
              />

              {/* Decorative areas */}
              <div className="absolute left-8 top-8 h-24 w-32 rounded-[35%] bg-[#E4E3DD]" />
              <div className="absolute bottom-8 right-8 h-28 w-36 rounded-[35%] bg-[#E4E3DD]" />
              <div className="absolute right-16 top-16 h-14 w-20 rounded-[35%] bg-[#EAE9E4]" />

              {/* Main roads */}
              <div className="absolute left-[-10%] top-1/2 h-5 w-[120%] rotate-[-12deg] bg-white" />
              <div className="absolute left-1/2 top-[-20%] h-[140%] w-5 rotate-[15deg] bg-white" />
              
              {/* Search radius shade */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E4775C]/40 bg-[#E4775C]/15 transition-all duration-300 ease-out"
                style={{
                  width: `${50 + ((radius - 1) / 19) * 300}px`,
                  height: `${50 + ((radius - 1) / 19) * 300}px`,
                }}
              />
              {/* Location marker */}
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-[#E4775C] text-xl text-white shadow-md">
                  ●
                </div>

                <span className="mt-2 rounded-md bg-white px-3 py-1 text-xs font-semibold text-[#30343B] shadow-sm">
                  You
                </span>
              </div>

              {/* Map notice */}
              <div className="absolute bottom-4 left-4 rounded-md bg-white/90 px-3 py-2 text-xs text-[#73777D] shadow-sm">
                Interactive map coming soon
              </div>
            </div>

            {/* Location controls */}
            <div className="border-t border-[#E6E5E1] p-5">

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-normal text-[#30343B]">
                    Your location
                  </h2>

                  <p className="mt-1 text-xs text-[#73777D]">
                    Where should we search?
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCurrentLocation}
                  disabled={isLocating}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    isLocating
                      ? "cursor-wait bg-[#F1F0ED] text-[#73777D]"
                      : useCurrentLocation
                      ? "bg-[#E6F3E9] text-[#39834D] hover:bg-[#D9EBDD]"
                      : "bg-[#F1F0ED] text-[#30343B] hover:bg-[#E8E7E3]"
                  }`}
                >
                  {isLocating ? (
                    <>
                      <svg
                        className="h-3.5 w-3.5 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Getting your location...
                    </>
                  ) : useCurrentLocation ? (
                    "✓ Using your current location"
                  ) : (
                    "◎ Use current location"
                  )}
                </button>
              </div>

              {/* Location input */}
              <input
                type="text"
                value={location}
                onChange={(event) => {
                  setLocation(event.target.value);
                  setUseCurrentLocation(false);
                  setMessage("");
                }}
                placeholder="Enter a city, town, or address"
                className="mt-4 w-full rounded-md border border-[#E6E5E1] bg-[#F8F8F6] px-4 py-3 text-sm outline-none transition placeholder:text-[#A0A1A2] focus:border-[#E4775C]"
              />

              {/* Proximity slider */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-[#30343B]">
                    Search proximity
                  </label>

                  <span className="rounded-md bg-[#F1F0ED] px-3 py-1 text-sm font-semibold text-[#30343B]">
                    {radius} km
                  </span>
                </div>

                <input
                  type="range"
                  min="1"
                  max="20"
                  value={radius}
                  onChange={(event) =>
                    setRadius(Number(event.target.value))
                  }
                  className="mt-4 w-full accent-[#E4775C]"
                />

                <div className="flex justify-between text-xs text-[#A0A1A2]">
                  <span>1 km</span>
                  <span>20 km</span>
                </div>
              </div>
            </div>
          </div>

          {/* Travel information will appear here after a recommendation */}

        </div>

        {/* RIGHT COLUMN: PREFERENCES */}
        <div className="flex flex-col">

          <div className="rounded-md border border-[#E6E5E1] bg-white p-6">

            {/* Form heading */}
            <div>
              <h2 className="font-display text-2xl font-normal tracking-normal text-[#30343B]">
                What are you craving?
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-[#73777D]">
                Tell us what you're in the mood for. We'll take care of
                the rest.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-6">

              {/* Cravings */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#30343B]">
                  Describe your cravings
                  <span className="ml-2 font-normal text-[#E4775C]">
                    (Optional)
                  </span>
                </label>

                <textarea
                  value={cravings}
                  onChange={(event) => setCravings(event.target.value)}
                  placeholder="e.g. Something warm, filling, and affordable..."
                  rows={3}
                  className="w-full resize-none rounded-md border border-[#E6E5E1] bg-[#F8F8F6] px-4 py-3 text-sm outline-none transition placeholder:text-[#A0A1A2] focus:border-[#E4775C]"
                />
              </div>

              {/* Cuisine */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#30343B]">
                  What type of food?
                </label>

                <div className="flex flex-wrap gap-2">
                  {cuisineOptions.map((item) => {
                    const preference = cuisinePreferences[item] || "neutral";

                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => handleCuisineClick(item)}
                        className={`rounded-md border px-3 py-2 text-sm font-medium transition ${
                          preference === "include"
                            ? "border-[#E4775C] bg-[#FCEAE5] text-[#C85F45]"
                            : preference === "exclude"
                            ? "border-[#D6A09A] bg-[#F8EDEA] text-[#A44F49] line-through"
                            : "border-[#E6E5E1] bg-white text-[#73777D] hover:bg-[#F8F8F6]"
                        }`}
                      >
                        {preference === "include" && "✓ "}
                        {preference === "exclude" && "× "}
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#30343B]">
                  What's your budget?
                </label>

                <div className="grid grid-cols-4 gap-1 rounded-md bg-[#F1F0ED] p-1">
                  {[
                    { value: "₱", label: "Under ₱150" },
                    { value: "₱₱", label: "₱150–₱300" },
                    { value: "₱₱₱", label: "₱300–₱500" },
                    { value: "₱₱₱₱", label: "Above ₱500" },
                  ].map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setBudget(item.value)}
                      className={`relative rounded-sm px-1 py-1.5 text-center transition-colors duration-200 ${
                        budget === item.value
                          ? "text-[#E4775C]"
                          : "text-[#73777D] hover:text-[#30343B]"
                      }`}
                    >
                      {budget === item.value && (
                        <motion.div
                          layoutId="budget-selection"
                          className="absolute inset-0 rounded-sm bg-white shadow-sm"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                        />
                      )}

                      <span className="relative z-10 block text-sm font-semibold">
                        {item.value}
                      </span>

                      <span className="relative z-10 mt-0.5 block text-[10px] leading-tight">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dietary restrictions */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#30343B]">
                  Dietary restrictions
                  <span className="ml-2 font-normal text-[#E4775C]">
                    (Optional)
                  </span>
                </label>

                <input
                  type="text"
                  value={dietary}
                  onChange={(event) => setDietary(event.target.value)}
                  placeholder="e.g. Vegetarian, no peanuts..."
                  className="w-full rounded-md border border-[#E6E5E1] bg-[#F8F8F6] px-4 py-3 text-sm outline-none transition placeholder:text-[#A0A1A2] focus:border-[#E4775C]"
                />
              </div>

              {/* More preferences */}
              <div className="rounded-lg bg-[#F1F0ED] p-4">
                <p className="text-sm font-semibold text-[#30343B]">
                  More preferences
                </p>

                <p className="mt-1 text-xs leading-relaxed text-[#73777D]">
                  We'll add options such as open now and other filters
                  in the next iteration.
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full rounded-lg bg-[#E4775C] px-5 py-4 font-semibold text-white shadow-sm transition hover:bg-[#D5684E]"
              >
                Find me something to eat →
              </button>

              {message && (
                <p
                  aria-live="polite"
                  className="text-sm text-[#73777D]"
                >
                  {message}
                </p>
              )}

              <p className="text-center text-xs text-[#A0A1A2]">
                No account required. Just good food.
              </p>

            </form>
          </div>
        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-[#E6E5E1] py-6 text-center text-xs text-[#A0A1A2]">
        G Kain? · Find your next favorite.
      </footer>

    </main>
  );
}
