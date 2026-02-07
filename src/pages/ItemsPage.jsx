import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { fetchItems } from "../api/itemsApi";

const ALLOWED_CATEGORIES = ["BOOKS", "GADGETS", "NOTES"];

const ItemsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const categoryParam = searchParams.get("category");
  const searchParam = searchParams.get("search");

  useEffect(() => {
    const loadItems = async () => {
      try {
        const data = await fetchItems();
        setItems(data);
      } catch (err) {
        console.error("Failed to fetch items", err);
      } finally {
        setLoading(false);
      }
    };

    loadItems();
  }, []);

  const filteredItems = items.filter((item) => {
    if (categoryParam) {
      return item.category === categoryParam.toUpperCase();
    }

    if (searchParam) {
      const normalized = searchParam.trim().toUpperCase();
      if (!ALLOWED_CATEGORIES.includes(normalized)) return false;
      return item.category === normalized;
    }

    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-gray-400">
        Loading items…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-16 px-6 text-white">
      <div className="mx-auto max-w-7xl">

        {/* SEARCH */}
        <div className="mb-6 space-y-2">
          <input
            placeholder="Search Books / Gadgets / Notes"
            className="w-full max-w-xl mx-auto block rounded-xl bg-white/10 px-4 py-3 text-white outline-none"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const value = e.target.value.trim();
                if (value) {
                  navigate(`/items?search=${encodeURIComponent(value)}`);
                }
              }
            }}
          />

          <div className="flex justify-between">
            <h2 className="text-2xl font-semibold">
              {categoryParam
                ? `${categoryParam} Listings`
                : searchParam
                ? `Search: ${searchParam}`
                : "All Listings"}
            </h2>

            <span className="text-sm text-gray-400">
              {filteredItems.length} items found
            </span>
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-white/10 border border-white/10 p-5"
            >
              <h3 className="text-lg font-medium mb-2">{item.name}</h3>

              <p className="text-green-400 text-xl font-bold">
                ₹{item.sellingPrice}
              </p>

              <p className="text-sm text-gray-400 line-through">
                ₹{item.actualPrice}
              </p>

              <div className="flex gap-2 text-xs text-gray-300 mt-3">
                <span className="px-3 py-1 rounded-full bg-white/10">
                  {item.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10">
                  {item.condition}
                </span>
              </div>

              <button
                onClick={() => navigate(`/product/${item.id}`)}
                className="mt-4 w-full bg-white text-black py-2 rounded-xl"
              >
                View Details
              </button>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="mt-20 text-center text-gray-400">
            No items found
          </p>
        )}
      </div>
    </div>
  );
};

export default ItemsPage;
