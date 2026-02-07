const BASE_URL = "http://localhost:8080/api/items";

/* ---------- GET ALL / CATEGORY ---------- */
export const fetchItems = async (category) => {
  const url = category
    ? `${BASE_URL}?category=${category}`
    : BASE_URL;

  const res = await fetch(url);
  if (!res.ok) return [];
  return res.json();
};


/* ---------- GET BY ID ---------- */
export const fetchItemById = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) return null;
  return res.json();
};

/* ---------- SEARCH ---------- */
export const searchItems = async (name) => {
  const res = await fetch(`${BASE_URL}/search?name=${name}`);
  if (!res.ok) return [];
  return res.json();
};

/* ---------- CREATE ---------- */
// itemsApi.js
export const createItem = async (formData) => {
  const res = await fetch("http://localhost:8080/api/items", {
    method: "POST",
    body: formData, // ✅ DO NOT SET HEADERS
  });

  if (!res.ok) {
    const error = await res.text();
    console.error(error);
    throw new Error("Failed to create item");
  }

  return res.json();
};




/* ---------- UPDATE ---------- */
export const updateItem = async (id, item) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  if (!res.ok) return null;
  return res.json();
};

/* ---------- DELETE ---------- */
export const deleteItem = async (id) => {
  await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
};
