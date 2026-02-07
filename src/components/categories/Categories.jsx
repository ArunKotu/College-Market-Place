import React from "react";
import { useNavigate } from "react-router-dom";
import gadget from "../../images/Gagets.jpg";
import notes from "../../images/NotesImg.jpg";

const Categories = () => {
  const navigate = useNavigate();

  const categories = [
    {
      name: "Books",
      img: "https://images.unsplash.com/photo-1658388487630-9f102bbf4b26?q=80&w=800&auto=format&fit=crop",
    },
    {
      name: "Gadgets",
      img: gadget,
    },
    {
      name: "Notes",
      img: notes,
    },
  ];

  return (
    <section className="bg-black py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold text-white">
            Browse by Category
          </h2>
          <p className="mt-3 text-gray-400">
            Find what you need, directly from your campus
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-items-center">
          {categories.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() =>
                navigate(`/items?category=${encodeURIComponent(cat.name)}`)
              }
              className="group w-60 overflow-hidden rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 transition hover:scale-[1.02] hover:border-white/30"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
              </div>

              <div className="p-5 text-center">
                <p className="text-lg font-medium text-white">
                  {cat.name}
                </p>
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Categories;
