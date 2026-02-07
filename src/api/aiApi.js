const AI_BASE_URL = "http://localhost:8080/api/ai";

/**
 * Calls backend AI service
 */
export async function generateAISuggestion(payload) {
  try {
    const res = await fetch(`${AI_BASE_URL}/suggest`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error("AI request failed");
    }

    return await res.json();
  } catch (err) {
    console.error("AI ERROR:", err);
    return null;
  }
}
