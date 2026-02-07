import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import heroImg from "../images/HeroSectionImg.jpg";

const Hero = () => {
  const [query, setQuery] = useState("");
  const [showContent, setShowContent] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleSearch = () => {
    if (!query.trim()) return;
    navigate(`/items?search=${encodeURIComponent(query)}`);
  };

  return (
    <section className="relative h-screen overflow-hidden">

      {/* Background image */}
      <img
        src={heroImg}
        alt="Campus Marketplace"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-black/70"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <div
          className={`max-w-3xl text-center transition-all duration-600 ease-out
            ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
          `}
        >
          <span className="mb-6 inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur">
            AI-Powered Campus Marketplace
          </span>

          <h1 className="mt-6 text-4xl font-semibold leading-tight text-white md:text-5xl">
            Buy & Sell Within Your Campus
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-200">
            A trusted place for students to exchange books, gadgets, and notes —
            smarter pricing, faster selling, powered by AI.
          </p>

          {/* Search box */}
          <div className="mx-auto mt-10 flex w-full max-w-xl items-center rounded-2xl bg-white/90 p-2 backdrop-blur">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search books, gadgets, notes…"
              className="flex-1 bg-transparent px-4 py-3 text-sm text-black outline-none"
            />
            <button
              onClick={handleSearch}
              className="rounded-xl bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-500 transition"
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
