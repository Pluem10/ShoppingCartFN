import React from "react";
import CategoryBadge from "./categoryBadge.jsx";

export default function ProductCard({ product, onBuy }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-slate-900/60 shadow-lg ring-1 ring-white/5">
      {/* image */}
      <div className="relative h-44 w-full bg-slate-800">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.src = "https://picsum.photos/seed/product/900/500";
          }}
        />
        <CategoryBadge text={product.category} />
      </div>

      {/* content */}
      <div className="p-5">
        <div className="flex items-end justify-between gap-3">
          <h3 className="text-lg font-semibold text-slate-100">
            {product.name}
          </h3>
          <div className="text-sm font-semibold text-slate-300">
            ${product.price}
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {product.desc}
        </p>

        <p className="mt-3 text-xs text-slate-400">
          Available:{" "}
          <span className="font-semibold text-slate-200">
            {product.available}
          </span>
        </p>

        <button
          onClick={() => onBuy?.(product)}
          className="mt-4 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-400 active:scale-[0.99]"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
