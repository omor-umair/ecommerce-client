
"use client";

import React, { Suspense, useMemo, useState, useEffect } from "react";
import {
  LuChevronUp,
  LuChevronDown,
  LuCheck,
  LuSlidersHorizontal,
  LuRotateCcw,
  LuX,
  LuSearch,
} from "react-icons/lu";
import { FaStar } from "react-icons/fa";
import defaultProductsData from "@/app/data/products_2.json";

const ratings = [5, 4, 3, 2, 1];

const discountThresholds = [50, 30, 20, 10];

export const INITIAL_FILTERS = {
  categories: [],
  maxPrice: 100,
  ratings: [],
  brands: [],
  discount: "",
  availability: {
    inStock: false,
    onSale: false,
    freeShipping: false,
  },
};

const formatCategoryLabel = (slugOrName) => {
  const raw = String(slugOrName || "").trim();
  if (!raw) return "";
  return raw
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const buildFilterOptionsFromProducts = (products) => {
  const list = Array.isArray(products) ? products : [];

  const categoryMap = new Map();
  const brandSet = new Set();
  const availableDiscounts = new Set();
  let highestPrice = 0;

  for (const item of list) {
    if (!item || typeof item !== "object") continue;

    // 1. Category & count
    if (item.category) {
      const catId = String(item.category).trim();
      if (catId) {
        const existing = categoryMap.get(catId);
        if (existing) {
          existing.count += 1;
        } else {
          categoryMap.set(catId, {
            id: catId,
            label: formatCategoryLabel(catId),
            count: 1,
          });
        }
      }
    }

    // 2. Unique Brand
    if (item.brand) {
      const brandName = String(item.brand).trim();
      if (brandName) {
        brandSet.add(brandName);
      }
    }

    // 3. Price ceiling
    const priceNum = Number(item.price) || 0;
    if (priceNum > highestPrice) {
      highestPrice = priceNum;
    }

    // 4. Discount calculation from JSON
    const rawDiscount = Number(item.discount) || 0;
    const oldPriceNum = Number(item.oldPrice) || 0;
    const effectiveDiscount =
      rawDiscount > 0
        ? Math.round(rawDiscount)
        : oldPriceNum > priceNum && priceNum > 0
          ? Math.round(((oldPriceNum - priceNum) / oldPriceNum) * 100)
          : 0;

    if (effectiveDiscount > 0) {
      for (const threshold of discountThresholds) {
        if (effectiveDiscount >= threshold) {
          availableDiscounts.add(`${threshold}% or more`);
        }
      }
    }
  }

  const categories = Array.from(categoryMap.values()).sort((a, b) =>
    a.label.localeCompare(b.label),
  );

  const brands = Array.from(brandSet).sort((a, b) => a.localeCompare(b));

  const discounts = discountThresholds
    .map((t) => `${t}% or more`)
    .filter((label) => availableDiscounts.has(label));

  const computedMaxPrice =
    highestPrice > 0 ? Math.ceil(highestPrice / 10) * 10 : 100;

  return {
    categories,
    brands,
    discounts: discounts.length > 0 ? discounts : ["10% or more", "20% or more"],
    computedMaxPrice,
  };
};

const SidebarSkeleton = () => (
  <aside className="w-64 shrink-0 bg-white border border-gray-200 rounded-lg p-4 space-y-5 animate-pulse">
    <div className="h-6 w-28 bg-gray-100 rounded" />
    <div className="space-y-2">
      <div className="h-4 w-36 bg-gray-100 rounded" />
      <div className="h-8 w-full bg-gray-100 rounded" />
      <div className="h-4 w-4/5 bg-gray-100 rounded" />
      <div className="h-4 w-3/4 bg-gray-100 rounded" />
      <div className="h-4 w-5/6 bg-gray-100 rounded" />
    </div>
    <div className="space-y-2">
      <div className="h-4 w-32 bg-gray-100 rounded" />
      <div className="h-3 w-full bg-gray-100 rounded" />
    </div>
  </aside>
);

const SidebarContent = ({
  products = defaultProductsData,
  filters: externalFilters,
  onFiltersChange,
  onResetFilters,
  maxPriceLimit,
  isMobileOpen = false,
  onCloseMobile,
}) => {


  // // [TEST - REMOVE AFTER TESTING]: লোডিং টেস্ট করার জন্য স্টেট ও useEffect
  // const [isSidebarLoading, setIsSidebarLoading] = useState(true);

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setIsSidebarLoading(false);
  //   }, 40000); // ১.৫ সেকেন্ড পর সাইডবার দেখাবে

  //   return () => clearTimeout(timer);
  // }, []);
  // // [TEST END]




  const { categories, brands, discounts, computedMaxPrice } = useMemo(
    () => buildFilterOptionsFromProducts(products),
    [products],
  );

  const effectiveMaxPrice = Number(maxPriceLimit) || computedMaxPrice;

  const [internalFilters, setInternalFilters] = useState({
    ...INITIAL_FILTERS,
    maxPrice: effectiveMaxPrice,
  });
  const [catSearch, setCatSearch] = useState("");

  const [openSections, setOpenSections] = useState({
    category: true,
    price: true,
    rating: true,
    brand: true,
    discount: false,
    availability: true,
  });



  const filters = externalFilters || internalFilters;

  const setFilters = (updater) => {
    if (onFiltersChange) {
      onFiltersChange((prev) =>
        typeof updater === "function" ? updater(prev) : updater,
      );
    } else {
      setInternalFilters((prev) =>
        typeof updater === "function" ? updater(prev) : updater,
      );
    }
  };

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleCategory = (id) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(id)
        ? prev.categories.filter((item) => item !== id)
        : [...prev.categories, id],
    }));
  };

  const toggleRating = (star) => {
    setFilters((prev) => ({
      ...prev,
      ratings: prev.ratings.includes(star)
        ? prev.ratings.filter((item) => item !== star)
        : [...prev.ratings, star],
    }));
  };

  const toggleBrand = (brand) => {
    setFilters((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter((item) => item !== brand)
        : [...prev.brands, brand],
    }));
  };

  const toggleAvailability = (key) => {
    setFilters((prev) => ({
      ...prev,
      availability: {
        ...prev.availability,
        [key]: !prev.availability[key],
      },
    }));
  };

  const handleReset = () => {
    setCatSearch("");
    if (onResetFilters) {
      onResetFilters();
    } else {
      setInternalFilters({ ...INITIAL_FILTERS, maxPrice: effectiveMaxPrice });
    }
  };

  const filteredCategories = categories.filter((cat) =>
    cat.label.toLowerCase().includes(catSearch.trim().toLowerCase()),
  );

  const activeCount =
    filters.categories.length +
    filters.ratings.length +
    filters.brands.length +
    (filters.discount ? 1 : 0) +
    (Number(filters.maxPrice) < Number(effectiveMaxPrice) ? 1 : 0) +
    Object.values(filters.availability).filter(Boolean).length;

  const content = (
    <aside className="w-full space-y-6 mt-1 bg-white text-gray-700 select-none">
      <div className="flex items-center justify-between pb-3.5 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <LuSlidersHorizontal className="w-5 h-5 text-emerald-600" />
          <span className="font-semibold text-gray-800">Filters</span>
          {activeCount > 0 && (
            <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              {activeCount}
            </span>
          )}
        </div>

        <div className="flex items-center justify-center gap-3 lg:gap-0">
          {activeCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-md border border-emerald-300 hover:border-emerald-500 hover:text-emerald-800 inline-flex items-center gap-1 text-sm font-medium transition-colors cursor-pointer"
            >
              <LuRotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="lg:hidden p-1.5 group rounded-full border border-red-500/30 hover:border-red-500 bg-rose-500/10 hover:bg-rose-500/15 text-red-500 hover:text-red-600 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <LuX className="w-5 h-5 shrink-0 transition-transform duration-300 ease-out group-hover:rotate-90" />
            </button>
          )}
        </div>
      </div>

      {/* 1. Shop by Category (Dynamic from JSON) */}
      <div className="pb-5 border-b border-gray-200">
        <button
          type="button"
          onClick={() => toggleSection("category")}
          className="w-full flex items-center justify-between font-semibold text-gray-800 mb-3 cursor-pointer"
        >
          <span>Shop by Category</span>
          {openSections.category ? <LuChevronUp /> : <LuChevronDown />}
        </button>

        {openSections.category && (
          <div className="space-y-3">
            <div className="relative">
              <LuSearch className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={catSearch}
                onChange={(e) => setCatSearch(e.target.value)}
                placeholder="Search category..."
                className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-emerald-600 focus:bg-white transition-colors"
              />
            </div>

            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
              {filteredCategories.length > 0 ? (
                filteredCategories.map((cat) => {
                  const checked = filters.categories.includes(cat.id);
                  return (
                    <label
                      key={cat.id}
                      className="flex items-center justify-between gap-2 text-sm cursor-pointer group"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCategory(cat.id)}
                          className="sr-only"
                        />
                        <span
                          className={`w-4 h-4 rounded-xs flex items-center justify-center border shrink-0 transition-colors ${
                            checked
                              ? "bg-emerald-600 border-emerald-600 text-white"
                              : "border-gray-300 bg-white group-hover:border-emerald-600"
                          }`}
                        >
                          {checked && <LuCheck className="w-3 h-3" />}
                        </span>
                        <span
                          className={`truncate ${
                            checked
                              ? "text-gray-900 font-medium"
                              : "text-gray-600 group-hover:text-gray-900"
                          }`}
                        >
                          {cat.label}
                        </span>
                      </span>
                      <span className="text-[11px] text-gray-400 shrink-0">
                        ({cat.count})
                      </span>
                    </label>
                  );
                })
              ) : (
                <p className="text-xs text-gray-400 py-1">No category found.</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 2. Filter By Price */}
      <div className="pb-5 border-b border-gray-200">
        <button
          type="button"
          onClick={() => toggleSection("price")}
          className="w-full flex items-center justify-between font-semibold text-gray-800 mb-3 cursor-pointer"
        >
          <span>Filter By Price</span>
          {openSections.price ? <LuChevronUp /> : <LuChevronDown />}
        </button>

        {openSections.price && (
          <div>
            <input
              type="range"
              min={0}
              max={effectiveMaxPrice}
              value={filters.maxPrice}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  maxPrice: Number(e.target.value),
                }))
              }
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
              <span>
                Price:{" "}
                <strong className="text-gray-800">
                  $0 — ${filters.maxPrice}
                </strong>
              </span>
              <span className="text-emerald-600 font-medium">
                Max ${filters.maxPrice}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 3. Brands (Dynamic Unique Brands from JSON) */}
      <div className="pb-5 border-b border-gray-200">
        <button
          type="button"
          onClick={() => toggleSection("brand")}
          className="w-full flex items-center justify-between font-semibold text-gray-800 mb-3 cursor-pointer"
        >
          <span>Brands</span>
          {openSections.brand ? <LuChevronUp /> : <LuChevronDown />}
        </button>

        {openSections.brand && (
          <div className="space-y-2.5">
            {brands.length > 0 ? (
              brands.map((brand) => {
                const checked = filters.brands.includes(brand);
                return (
                  <label
                    key={brand}
                    className="flex items-center gap-2.5 text-sm cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleBrand(brand)}
                      className="sr-only"
                    />
                    <span
                      className={`w-4 h-4 rounded-xs flex items-center justify-center border shrink-0 transition-colors ${
                        checked
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "border-gray-300 bg-white group-hover:border-emerald-600"
                      }`}
                    >
                      {checked && <LuCheck className="w-3 h-3" />}
                    </span>
                    <span
                      className={
                        checked
                          ? "text-gray-900 font-medium"
                          : "text-gray-600 group-hover:text-gray-900"
                      }
                    >
                      {brand}
                    </span>
                  </label>
                );
              })
            ) : (
              <p className="text-xs text-gray-400">No brands available.</p>
            )}
          </div>
        )}
      </div>

      {/* 4. Discount (Dynamic from JSON) */}
      <div className="pb-5 border-b border-gray-200">
        <button
          type="button"
          onClick={() => toggleSection("discount")}
          className="w-full flex items-center justify-between font-semibold text-gray-800 mb-3 cursor-pointer"
        >
          <span>Discount</span>
          {openSections.discount ? <LuChevronUp /> : <LuChevronDown />}
        </button>

        {openSections.discount && (
          <div className="space-y-2">
            {discounts.map((item) => {
              const active = filters.discount === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    setFilters((prev) => ({
                      ...prev,
                      discount: active ? "" : item,
                    }))
                  }
                  className={`w-full text-left px-2.5 py-1.5 rounded text-xs transition-colors cursor-pointer ${
                    active
                      ? "bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 5. Availability & Offers */}
      <div className="pb-5 border-b border-gray-200">
        <button
          type="button"
          onClick={() => toggleSection("availability")}
          className="w-full flex items-center justify-between font-semibold text-gray-800 mb-3 cursor-pointer"
        >
          <span>Availability & Offers</span>
          {openSections.availability ? <LuChevronUp /> : <LuChevronDown />}
        </button>

        {openSections.availability && (
          <div className="space-y-2.5">
            {[
              { key: "inStock", label: "In Stock Only" },
              { key: "onSale", label: "On Sale" },
              { key: "freeShipping", label: "Free Shipping" },
            ].map((opt) => {
              const checked = Boolean(filters.availability[opt.key]);
              return (
                <label
                  key={opt.key}
                  className="flex items-center gap-2.5 text-sm cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleAvailability(opt.key)}
                    className="sr-only"
                  />
                  <span
                    className={`w-4 h-4 rounded-xs flex items-center justify-center border shrink-0 transition-colors ${
                      checked
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "border-gray-300 bg-white group-hover:border-emerald-600"
                    }`}
                  >
                    {checked && <LuCheck className="w-3 h-3" />}
                  </span>
                  <span
                    className={
                      checked
                        ? "text-gray-900 font-medium"
                        : "text-gray-600 group-hover:text-gray-900"
                    }
                  >
                    {opt.label}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 6. Filter By Rating */}
      <div className="mb-3">
        <button
          type="button"
          onClick={() => toggleSection("rating")}
          className="w-full flex items-center justify-between font-semibold text-gray-800 mb-3 cursor-pointer"
        >
          <span>Filter By Rating</span>
          {openSections.rating ? <LuChevronUp /> : <LuChevronDown />}
        </button>

        {openSections.rating && (
          <div className="space-y-2.5">
            {ratings.map((star) => {
              const checked = filters.ratings.includes(star);
              return (
                <label
                  key={star}
                  className="flex items-center gap-2.5 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleRating(star)}
                    className="sr-only"
                  />
                  <span
                    className={`w-4 h-4 rounded-xs flex items-center justify-center border shrink-0 transition-colors ${
                      checked
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "border-gray-300 bg-white group-hover:border-emerald-600"
                    }`}
                  >
                    {checked && <LuCheck className="w-3 h-3" />}
                  </span>
                  <span className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < star ? "text-amber-400" : "text-gray-200"
                        }`}
                      />
                    ))}
                  </span>
                  <span className="text-xs text-gray-500">& up</span>
                </label>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
  

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <div className="hidden lg:block w-64 shrink-0 lg:sticky lg:top-28 max-h-[calc(100vh-8rem)] overflow-y-auto bg-white border border-gray-200 rounded-lg p-4 custom-scrollbar">
        {content}
      </div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-950/30 backdrop-blur-sm transition-opacity duration-300"
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-4 shadow-2xl">
            {content}
          </div>
        </div>
      )}
    </>
  );
};

const Sidebar = (props) => {
  return (
    <Suspense fallback={<SidebarSkeleton />}>
      <SidebarContent {...props} />
    </Suspense>
  );
};

export default Sidebar;