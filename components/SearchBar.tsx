"use client";
import { useState } from "react";

export default function Search({ onResults }: { onResults: (data: any) => void }) {
  const [query, setQuery] = useState("");

  async function handleSearch() {
    const res = await fetch("/api/transactions", {
      method: "POST",
      body: JSON.stringify({ query }),
    });
    const data = await res.json();
    onResults(data);
  }

  return (
    <div className="flex gap-2 p-2">
      <input
        type="text"
        placeholder="Search transactions..."
        className="border rounded p-2 flex-1"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Search
      </button>
    </div>
  );
}
