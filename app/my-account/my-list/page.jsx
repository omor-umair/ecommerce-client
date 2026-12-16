"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LuHeart, LuTrash2, LuShoppingBag, LuCheck, LuX } from "react-icons/lu";

const INITIAL_WISHLIST = [
  {
    id: "wish-1",
    title: "Wireless Noise-Cancelling Headphones",
    category: "Electronics",
    price: 4200,
    oldPrice: 5000,
    inStock: true,
    image: "",
  },
  {
    id: "wish-2",
    title: "Minimalist Ergonomic Desk Lamp",
    category: "Home & Living",
    price: 1850,
    oldPrice: null,
    inStock: true,
    image: "",
  },
  {
    id: "wish-3",
    title: "Insulated Stainless Steel Travel Mug",
    category: "Accessories",
    price: 950,
    oldPrice: 1200,
    inStock: false,
    image: "",
  },
];

export default function MyListPage() {
  const [items, setItems] = useState(INITIAL_WISHLIST);
  const [feedback, setFeedback] = useState("");

  const handleRemoveItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setFeedback("Item removed from your list.");
  };

  const handleMoveToBag = (item) => {
    if (!item.inStock) return;
    setFeedback(`"${item.title}" is ready in your shopping bag.`);
  };

  return (
    <div className="w-full bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
      {/* হেডার */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-gray-100">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-gray-800">
            My List
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Items you have saved for later ({items.length})
          </p>
        </div>

        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[#00a878] text-[#00a878] hover:bg-[#00a878] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
        >
          <span>Continue Shopping</span>
        </Link>
      </div>

      {feedback && (
        <div className="mb-4 flex items-center justify-between gap-2 rounded border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-800">
          <div className="flex items-center gap-2">
            <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
            <span>{feedback}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback("")}
            aria-label="Dismiss notification"
            className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
          >
            <LuX className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* লিস্ট আইটেমসমূহ */}
      {items.length === 0 ? (
        <div className="border border-dashed border-gray-300 rounded-md py-12 px-4 text-center bg-gray-50/50">
          <div className="w-11 h-11 rounded-full bg-emerald-50 text-[#00a878] flex items-center justify-center mx-auto mb-3">
            <LuHeart className="w-5 h-5" />
          </div>
          <p className="text-sm font-semibold text-gray-700 mb-1">
            Your saved list is empty
          </p>
          <p className="text-xs text-gray-500 mb-4">
            Save your favorite items here so you can find them easily later.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#00a878] hover:bg-[#009268] text-white text-xs font-semibold transition-colors"
          >
            <span>Browse Products</span>
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {items.map((item) => (
            <div
              key={item.id}
              className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <div className="w-16 h-16 rounded border border-gray-200 bg-[#f7f9f8] flex items-center justify-center shrink-0 text-xs font-bold text-[#00a878]">
                  {item.title.slice(0, 2).toUpperCase()}
                  {/* {item.img && (
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover rounded"
                    />
                  )} */}
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-medium text-gray-500">
                      {item.category}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                        item.inStock
                          ? "bg-emerald-50 text-[#00855e]"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {item.inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>

                  <h2 className="text-sm font-semibold text-gray-800 truncate">
                    {item.title}
                  </h2>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-900">
                      ৳{item.price.toLocaleString()}
                    </span>
                    {item.oldPrice && (
                      <span className="text-xs text-gray-400 line-through">
                        ৳{item.oldPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 shrink-0">
                <button
                  type="button"
                  disabled={!item.inStock}
                  onClick={() => handleMoveToBag(item)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#00a878] hover:bg-[#009268] disabled:bg-gray-200 disabled:text-gray-400 text-white text-xs font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <LuShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Bag</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleRemoveItem(item.id)}
                  aria-label={`Remove ${item.title}`}
                  title="Remove item"
                  className="p-2 rounded border border-gray-200 text-gray-400 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <LuTrash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}