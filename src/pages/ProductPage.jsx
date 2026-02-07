import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchItemById } from "../api/itemsApi";

const ProductPage = () => {
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    const loadItem = async () => {
      try {
        const data = await fetchItemById(id);
        setItem(data);
      } catch (err) {
        console.error("Failed to fetch item", err);
      } finally {
        setLoading(false);
      }
    };

    loadItem();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-gray-400">
        Loading product…
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-gray-400">
        Product not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-28 px-6 text-white">
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* IMAGE */}
        <div className="rounded-3xl bg-white/10 border border-white/10 h-105 flex items-center justify-center overflow-hidden">
          {item.imagePath ? (
            <img
              src={`http://localhost:8080/uploads/${item.imagePath}`}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-gray-400">No Image</span>
          )}
        </div>

        {/* INFO */}
        <div>
          <h1 className="text-3xl font-semibold mb-4">{item.name}</h1>

          {/* SELLING PRICE */}
          <p className="text-3xl font-bold text-green-400 mb-1">
            ₹{item.sellingPrice}
          </p>

          {/* ACTUAL PRICE */}
          <p className="text-sm text-gray-400 mb-6">
            MRP ₹{item.actualPrice}
          </p>

          {/* TAGS */}
          <div className="flex gap-3 mb-6 text-sm text-gray-300">
            <span className="px-4 py-1 rounded-full bg-white/10">
              {item.category}
            </span>
            <span className="px-4 py-1 rounded-full bg-white/10">
              {item.condition}
            </span>
          </div>

          {/* DESCRIPTION */}
          <p className="text-gray-300 mb-8">
            {item.description || "No description provided"}
          </p>

          {/* DATE */}
          <div className="rounded-2xl bg-white/10 border border-white/10 p-5 mb-6">
            <p className="text-sm text-gray-400 mb-1">Posted on</p>
            <p>{new Date(item.createdAt).toLocaleString()}</p>
          </div>

          {/* CONTACT */}
          <button
            onClick={() => setShowContact(true)}
            className="w-full bg-white text-black py-3 rounded-xl mb-4"
          >
            Contact Seller
          </button>

          {showContact && item.phoneNumber && (
            <div className="rounded-xl bg-white/10 border border-white/10 p-4 text-center">
              <p className="text-sm text-gray-400 mb-1">
                Seller Phone Number
              </p>
              <a
                href={`tel:${item.phoneNumber}`}
                className="text-xl font-semibold text-green-400 hover:underline"
              >
                {item.phoneNumber}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
