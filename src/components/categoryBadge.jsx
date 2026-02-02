import React from "react";

export default function CategoryBadge({ text }) {
  return (
    <span className="absolute right-3 top-3 rounded-full bg-fuchsia-500/90 px-3 py-1 text-xs font-semibold text-white shadow">
      {text}
    </span>
  );
}
