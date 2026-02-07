import React, { useState } from "react";
import { generateAISuggestion } from "../api/aiApi";
import { createItem } from "../api/itemsApi";

const categories = ["BOOKS", "GADGETS", "NOTES"];
const conditions = ["NEW", "GOOD", "USED"];

const PostItemPage = () => {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [actualPrice, setActualPrice] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const [loadingAI, setLoadingAI] = useState(false);
  const [posting, setPosting] = useState(false);

  /* ======================
     AI GENERATION
     ====================== */
  const handleGenerateAI = async () => {
    if (!name || !category || !condition || !actualPrice) {
      alert("Fill name, category, condition & actual price");
      return;
    }

    setLoadingAI(true);
    try {
      const result = await generateAISuggestion({
        name,
        category,
        condition,
        originalPrice: Number(actualPrice), // ✅ FIXED KEY
      });

      if (!result || result.error) {
        alert("AI generation failed");
        return;
      }

      setSellingPrice(
        result.suggestedPrice != null
          ? String(result.suggestedPrice)
          : ""
      );
      setDescription(result.description ?? "");
    } catch (err) {
      console.error(err);
      alert("AI generation failed");
    } finally {
      setLoadingAI(false);
    }
  };

  /* ======================
     POST ITEM
     ====================== */
  const handlePostItem = async () => {
    if (
      !name ||
      !phoneNumber ||
      !category ||
      !condition ||
      !actualPrice ||
      !sellingPrice
    ) {
      alert("Please fill all required fields");
      return;
    }

    setPosting(true);
    try {
      const item = {
        name,
        phoneNumber,
        category,
        condition,
        actualPrice: Number(actualPrice),
        sellingPrice: Number(sellingPrice),
        description,
      };

      const formData = new FormData();
      formData.append(
        "item",
        new Blob([JSON.stringify(item)], { type: "application/json" })
      );

      if (imageFile) {
        formData.append("image", imageFile);
      }

      await createItem(formData);

      alert("Item posted successfully");

      setName("");
      setPhoneNumber("");
      setCategory("");
      setCondition("");
      setActualPrice("");
      setSellingPrice("");
      setDescription("");
      setImageFile(null);
    } catch (err) {
      console.error(err);
      alert("Post failed");
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black pt-28 px-6 text-white">
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* LEFT FORM */}
        <div className="rounded-3xl bg-white/10 p-8 space-y-4">
          <h2 className="text-2xl font-semibold">Post an Item</h2>

          <label className="block cursor-pointer">
            <div className="border border-dashed border-white/30 rounded-xl p-4 text-center">
              {imageFile ? imageFile.name : "Click to upload product image"}
            </div>
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            />
          </label>

          <input
            placeholder="Item name"
            className="w-full bg-white/20 px-4 py-3 rounded-xl"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Phone number"
            className="w-full bg-white/20 px-4 py-3 rounded-xl"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />

          <div className="flex gap-3 flex-wrap">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`px-4 py-2 rounded-full border ${
                  category === c ? "bg-white text-black" : "border-white/30"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex gap-3 flex-wrap">
            {conditions.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCondition(c)}
                className={`px-4 py-2 rounded-full border ${
                  condition === c ? "bg-white text-black" : "border-white/30"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <input
            type="number"
            placeholder="Actual price"
            className="w-full bg-white/20 px-4 py-3 rounded-xl"
            value={actualPrice}
            onChange={(e) => setActualPrice(e.target.value)}
          />

          <input
            type="number"
            placeholder="Selling price"
            className="w-full bg-white/20 px-4 py-3 rounded-xl"
            value={sellingPrice}
            onChange={(e) => setSellingPrice(e.target.value)}
          />

          <div className="flex gap-4">
            <button
              type="button"
              onClick={handleGenerateAI}
              disabled={loadingAI}
              className="flex-1 border py-3 rounded-xl"
            >
              {loadingAI ? "Generating..." : "Generate with AI"}
            </button>

            <button
              type="button"
              onClick={handlePostItem}
              disabled={posting}
              className="flex-1 bg-white text-black py-3 rounded-xl"
            >
              {posting ? "Posting..." : "Post Item"}
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6 pt-10">
          <div className="rounded-3xl bg-white/10 p-6">
            <h3>AI Suggested Price</h3>
            <p className="text-green-400 text-2xl font-bold">
              {sellingPrice || "Not generated"}
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-6">
            <h3>AI Description</h3>
            <p className="text-gray-300">
              {description || "AI will generate description"}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PostItemPage;
