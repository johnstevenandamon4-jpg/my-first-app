"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFavorited((isFavorited) => !isFavorited)}
      className="mt-4 block rounded bg-blue-600 px-4 py-2 text-white"
    >
      {isFavorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}