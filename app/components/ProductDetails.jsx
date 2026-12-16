// "use client";

// import React, { useMemo, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { FaStar, FaHeart, FaRegHeart } from "react-icons/fa";
// import { LuShoppingCart, LuMinus, LuPlus } from "react-icons/lu";
// import productsData from "@/app/data/products_2.json";
// import { useDispatch } from "react-redux";
// import { addToCart } from "@/app/store/slices/cartSlice";

// const formatCurrency = (value) => {
//   const num = Number(value);
//   return Number.isFinite(num) ? `$${num.toFixed(2)}` : "$0.00";
// };

// const normalizeOptions = (singleVal, multiVal) => {
//   if (Array.isArray(multiVal) && multiVal.length > 0) {
//     return multiVal.map((item) => String(item).trim()).filter(Boolean);
//   }
//   if (Array.isArray(singleVal) && singleVal.length > 0) {
//     return singleVal.map((item) => String(item).trim()).filter(Boolean);
//   }
//   if (typeof singleVal === "string" && singleVal.trim()) {
//     return singleVal
//       .split(",")
//       .map((item) => item.trim())
//       .filter(Boolean);
//   }
//   return [];
// };

// const getColorSwatchStyle = (colorName) => {
//   const normalized = String(colorName || "")
//     .trim()
//     .toLowerCase();
//   const map = {
//     black: "#111827",
//     white: "#f9fafb",
//     red: "#ef4444",
//     green: "#10b981",
//     emerald: "#059669",
//     blue: "#3b82f6",
//     yellow: "#eab308",
//     orange: "#f97316",
//     pink: "#ec4899",
//     purple: "#8b5cf6",
//     gray: "#6b7280",
//     grey: "#6b7280",
//     brown: "#92400e",
//     navy: "#1e3a8a",
//   };
//   return map[normalized] || normalized;
// };

// const getInitials = (name) => {
//   const parts = String(name || "Guest")
//     .trim()
//     .split(/\s+/)
//     .filter(Boolean);
//   if (parts.length === 0) return "GU";
//   if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
//   return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
// };

// const DEFAULT_REVIEWS = [
//   {
//     id: "rev-1",
//     author: "MD MERAJ",
//     date: "2025-08-18",
//     rating: 5,
//     comment:
//       "Great quality product with fresh packaging and timely delivery. Matches the description accurately.",
//     badgeBg: "bg-[#10b981]",
//   },
//   {
//     id: "rev-2",
//     author: "Natinael Ch",
//     date: "2025-08-18",
//     rating: 5,
//     comment:
//       "Very satisfied with the overall experience. Worth the price and easy to order.",
//     badgeBg: "bg-[#c93b2b]",
//   },
// ];

// const ProductDetails = ({ product, onAddToCart }) => {
//   const dispatch = useDispatch();
//   const safeProduct = product && typeof product === "object" ? product : null;

//   const images = useMemo(() => {
//     if (!safeProduct) return [];
//     if (Array.isArray(safeProduct.images) && safeProduct.images.length > 0) {
//       return safeProduct.images.filter(Boolean);
//     }
//     return safeProduct.image ? [safeProduct.image] : [];
//   }, [safeProduct]);

//   const sizeOptions = useMemo(
//     () => normalizeOptions(safeProduct?.size, safeProduct?.sizes),
//     [safeProduct?.size, safeProduct?.sizes]
//   );

//   const colorOptions = useMemo(
//     () => normalizeOptions(safeProduct?.color, safeProduct?.colors),
//     [safeProduct?.color, safeProduct?.colors]
//   );

//   const relatedProducts = useMemo(() => {
//     const list = Array.isArray(productsData) ? productsData : [];
//     if (!safeProduct) return list.slice(0, 6);

//     const filtered = list.filter(
//       (item) =>
//         String(item?.id) !== String(safeProduct?.id) &&
//         item?.category === safeProduct?.category
//     );

//     if (filtered.length < 6) {
//       const extra = list.filter(
//         (item) =>
//           String(item?.id) !== String(safeProduct?.id) &&
//           item?.category !== safeProduct?.category
//       );
//       return [...filtered, ...extra].slice(0, 6);
//     }

//     return filtered.slice(0, 6);
//   }, [safeProduct]);

//   const price = Number(safeProduct?.price) || 0;
//   const oldPrice = Number(safeProduct?.oldPrice) || 0;
//   const rawDiscount = Number(safeProduct?.discount) || 0;
//   const stock = Math.max(0, Number(safeProduct?.stock) || 0);
//   const isOutOfStock = stock <= 0;

//   const computedDiscount = useMemo(() => {
//     if (rawDiscount > 0) return Math.round(rawDiscount);
//     if (oldPrice > price && price > 0) {
//       return Math.round(((oldPrice - price) / oldPrice) * 100);
//     }
//     return 0;
//   }, [rawDiscount, oldPrice, price]);

//   const [activeIndex, setActiveIndex] = useState(0);
//   const [selectedSize, setSelectedSize] = useState(sizeOptions[0] || "");
//   const [selectedColor, setSelectedColor] = useState(colorOptions[0] || "");
//   const [quantity, setQuantity] = useState(isOutOfStock ? 0 : 1);
//   const [isWishlisted, setIsWishlisted] = useState(false);

//   const [activeTab, setActiveTab] = useState("description");

//   const initialReviews = useMemo(() => {
//     if (Array.isArray(safeProduct?.reviews) && safeProduct.reviews.length > 0) {
//       return safeProduct.reviews;
//     }
//     return DEFAULT_REVIEWS;
//   }, [safeProduct]);

//   const [reviews, setReviews] = useState(initialReviews);
//   const [reviewText, setReviewText] = useState("");
//   const [reviewRating, setReviewRating] = useState(0);
//   const [hoverRating, setHoverRating] = useState(0);
//   const [reviewError, setReviewError] = useState("");

//   if (!safeProduct) {
//     return (
//       <div className="border border-gray-200 rounded-lg p-8 text-center bg-gray-50">
//         <p className="text-base font-semibold text-gray-800">
//           Product details are unavailable.
//         </p>
//       </div>
//     );
//   }

//   const rating = Math.max(0, Math.min(5, Number(safeProduct.rating) || 0));
//   const reviewCount =
//     Array.isArray(safeProduct.reviews) && safeProduct.reviews.length > 0
//       ? reviews.length
//       : Math.max(0, Number(safeProduct.reviewCount) || 0);
//   const currentImage = images[activeIndex] || images[0] || "";
//   const activeSize = selectedSize || sizeOptions[0] || "";
//   const activeColor = selectedColor || colorOptions[0] || "";

//   const fullDescription =
//     safeProduct.description ||
//     "Freshly sourced quality product carefully packed to preserve taste, aroma, and nutritional value.";

//   const handleDecreaseQty = () => {
//     if (isOutOfStock) return;
//     setQuantity((prev) => Math.max(1, prev - 1));
//   };

//   const handleIncreaseQty = () => {
//     if (isOutOfStock) return;
//     setQuantity((prev) => Math.min(stock, Math.max(1, prev) + 1));
//   };

//   const handleQtyInputChange = (e) => {
//     if (isOutOfStock) return;
//     const raw = parseInt(e.target.value, 10);
//     if (Number.isNaN(raw) || raw < 1) {
//       setQuantity(1);
//       return;
//     }
//     if (raw > stock) {
//       setQuantity(stock);
//       return;
//     }
//     setQuantity(raw);
//   };

//   const handleAddToCartClick = () => {
//     if (isOutOfStock || quantity < 1 || !safeProduct) return;

//     // শুধুমাত্র রিডাক্সে ডেটা পাঠানো হচ্ছে
//     dispatch(
//       addToCart({
//         ...safeProduct,
//         quantity,
//         selectedSize: activeSize || null,
//         selectedColor: activeColor || null,
//       })
//     );

//     // প্যারেন্টে যদি আলাদা কোনো কাজ (যেমন: টোস্ট মেসেজ) থাকে, তবে নিচের লাইনটি ব্যবহার করুন
//     if (typeof onAddToCart === "function") {
//       onAddToCart(safeProduct, quantity, {
//         size: activeSize || null,
//         color: activeColor || null,
//       });
//     }
//   };

//   const handleReviewSubmit = (e) => {
//     e.preventDefault();
//     const trimmedComment = reviewText.trim();

//     if (!trimmedComment) {
//       setReviewError("Please write a review before submitting.");
//       return;
//     }
//     if (reviewRating < 1) {
//       setReviewError("Please select a star rating.");
//       return;
//     }

//     const newEntry = {
//       id: `rev-${reviews.length + 1}`,
//       author: "Customer",
//       date: "2025-08-18",
//       rating: reviewRating,
//       comment: trimmedComment,
//       badgeBg: "bg-[#10b981]",
//     };

//     setReviews((prev) => [...prev, newEntry]);
//     setReviewText("");
//     setReviewRating(0);
//     setHoverRating(0);
//     setReviewError("");
//   };

//   const displayRating = hoverRating || reviewRating;

//   return (
//     <article className="bg-white text-gray-800 space-y-12">
//       {/* Main Single Product Section */}
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
//         {/* Left Column: Main Image + Thumbnails */}
//         <div className="lg:col-span-5 space-y-4 min-w-0">
//           <div
//             onContextMenu={(e) => e.preventDefault()}
//             className="relative aspect-square w-full bg-white border border-gray-200 rounded-md flex items-center justify-center p-6 overflow-hidden"
//           >
//             {computedDiscount > 0 && (
//               <span className="absolute top-3.5 left-3.5 z-10 bg-[#00a878] text-white text-xs font-semibold px-2.5 py-1 rounded-sm">
//                 {computedDiscount}%
//               </span>
//             )}

//             {currentImage ? (
//               <Image
//                 src={currentImage}
//                 alt={safeProduct.title || "Product Image"}
//                 fill
//                 priority
//                 draggable={false}
//                 sizes="(max-width: 1024px) 100vw, 40vw"
//                 className="object-contain p-4 transition-transform duration-300 hover:scale-105"
//               />
//             ) : (
//               <div className="flex flex-col items-center justify-center text-gray-400 text-xs">
//                 <span>No Image Available</span>
//               </div>
//             )}
//           </div>

//           {images.length > 0 && (
//             <div className="flex items-center gap-3 overflow-x-auto pb-1 custom-scrollbar">
//               {images.map((imgSrc, idx) => {
//                 const isSelected = idx === activeIndex;
//                 return (
//                   <button
//                     key={`${imgSrc}-${idx}`}
//                     type="button"
//                     onClick={() => setActiveIndex(idx)}
//                     onContextMenu={(e) => e.preventDefault()}
//                     aria-label={`View image ${idx + 1}`}
//                     className={`relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-sm border bg-white p-1.5 transition-all cursor-pointer ${
//                       isSelected
//                         ? "border-[#00a878] border-2"
//                         : "border-gray-200 hover:border-gray-300 opacity-80 hover:opacity-100"
//                     }`}
//                   >
//                     <Image
//                       src={imgSrc}
//                       alt={`${safeProduct.title} thumbnail ${idx + 1}`}
//                       fill
//                       sizes="80px"
//                       className="object-contain p-1"
//                     />
//                   </button>
//                 );
//               })}
//             </div>
//           )}
//         </div>

//         {/* Right Column: Title, Meta, Price, Stock, Color, Size & Actions */}
//         <div className="lg:col-span-7 space-y-4 min-w-0">
//           <h1 className="text-xl sm:text-2xl lg:text-[26px] font-semibold text-gray-900 leading-snug">
//             {safeProduct.title}
//           </h1>

//           {/* Brand, Category & Rating */}
//           <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-500">
//             {safeProduct.brand && (
//               <div>
//                 <span>Brand: </span>
//                 <strong className="font-semibold text-gray-800">
//                   {safeProduct.brand} {/* ID: {safeProduct.id} */}
//                 </strong>
//               </div>
//             )}

//             {safeProduct.category && (
//               <div>
//                 <span>Category: </span>
//                 <strong className="font-semibold text-gray-800">
//                   {safeProduct.category}
//                 </strong>
//               </div>
//             )}

//             <div className="flex items-center gap-1.5">
//               <div
//                 className="flex items-center gap-0.5"
//                 aria-label={`Rated ${rating} out of 5`}
//               >
//                 {Array.from({ length: 5 }).map((_, i) => (
//                   <FaStar
//                     key={i}
//                     className={`w-3.5 h-3.5 ${
//                       i < Math.round(rating)
//                         ? "text-amber-400"
//                         : "text-gray-200"
//                     }`}
//                   />
//                 ))}
//               </div>
//               <span className="text-gray-500">Review ({reviewCount})</span>
//             </div>
//           </div>

//           {/* Price & Stock */}
//           <div className="flex flex-wrap items-baseline gap-3 pt-1">
//             <span className="text-xl sm:text-2xl font-bold text-[#00a878]">
//               {formatCurrency(price)}
//             </span>

//             {oldPrice > price && (
//               <span className="text-sm sm:text-base text-gray-400 line-through">
//                 {formatCurrency(oldPrice)}
//               </span>
//             )}

//             <span className="text-xs sm:text-sm font-medium ml-1">
//               {isOutOfStock ? (
//                 <span className="text-rose-600 font-semibold">
//                   Out of Stock
//                 </span>
//               ) : (
//                 <>
//                   <span className="text-[#00a878] font-semibold">
//                     Available In Stock:
//                   </span>{" "}
//                   <span className="text-[#00a878] font-semibold">
//                     {stock.toLocaleString()} Items
//                   </span>
//                 </>
//               )}
//             </span>
//           </div>

//           {/* Color Selector */}
//           {colorOptions.length > 0 && (
//             <div className="pt-1 space-y-2">
//               <p className="text-xs sm:text-sm text-gray-600">
//                 <span>Color: </span>
//                 <strong className="font-semibold text-gray-900">
//                   {activeColor}
//                 </strong>
//               </p>
//               <div className="flex flex-wrap items-center gap-2.5">
//                 {colorOptions.map((colorItem) => {
//                   const isSelected = colorItem === activeColor;
//                   return (
//                     <button
//                       key={colorItem}
//                       type="button"
//                       onClick={() => setSelectedColor(colorItem)}
//                       className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border text-xs font-medium transition-all cursor-pointer ${
//                         isSelected
//                           ? "border-[#00a878] bg-[#00a878]/5 text-gray-900 ring-1 ring-[#00a878]"
//                           : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
//                       }`}
//                     >
//                       <span
//                         className="w-3.5 h-3.5 rounded-full border border-gray-300 shrink-0"
//                         style={{
//                           backgroundColor: getColorSwatchStyle(colorItem),
//                         }}
//                       />
//                       <span>{colorItem}</span>
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           {/* Size Selector */}
//           {sizeOptions.length > 0 && (
//             <div className="pt-1 space-y-2">
//               <p className="text-xs sm:text-sm text-gray-600">
//                 <span>Size: </span>
//                 <strong className="font-semibold text-gray-900">
//                   {activeSize}
//                 </strong>
//               </p>
//               <div className="flex flex-wrap items-center gap-2">
//                 {sizeOptions.map((sizeItem) => {
//                   const isSelected = sizeItem === activeSize;
//                   return (
//                     <button
//                       key={sizeItem}
//                       type="button"
//                       onClick={() => setSelectedSize(sizeItem)}
//                       className={`min-w-11 px-3 py-1.5 rounded-sm border text-xs font-semibold transition-all cursor-pointer ${
//                         isSelected
//                           ? "border-[#00a878] bg-[#00a878] text-white"
//                           : "border-gray-200 bg-white text-gray-700 hover:border-[#00a878]"
//                       }`}
//                     >
//                       {sizeItem}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           {/* Weight & Unit */}
//           {(safeProduct.weight || safeProduct.unit) && (
//             <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 pt-1">
//               {safeProduct.weight && (
//                 <span>
//                   Weight:{" "}
//                   <strong className="text-gray-700 font-medium">
//                     {safeProduct.weight}
//                   </strong>
//                 </span>
//               )}
//               {safeProduct.unit && (
//                 <span>
//                   Unit:{" "}
//                   <strong className="text-gray-700 font-medium">
//                     {safeProduct.unit}
//                   </strong>
//                 </span>
//               )}
//             </div>
//           )}

//           {/* Free Shipping Note */}
//           {Boolean(safeProduct.freeShipping) && (
//             <p className="text-xs font-medium text-[#00a878]">
//               Eligible for Free Shipping
//             </p>
//           )}

//           {/* Quantity + Add to Cart + Wishlist */}
//           <div className="flex flex-wrap items-center gap-3 pt-3">
//             <div className="inline-flex items-center h-11 border border-gray-200 rounded-sm bg-white overflow-hidden">
//               <input
//                 type="number"
//                 min={isOutOfStock ? 0 : 1}
//                 max={stock > 0 ? stock : 0}
//                 value={quantity}
//                 onChange={handleQtyInputChange}
//                 disabled={isOutOfStock}
//                 aria-label="Quantity"
//                 className="w-12 h-full text-center text-sm font-medium text-gray-800 focus:outline-none disabled:bg-gray-50 disabled:text-gray-400 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
//               />
//               <div className="flex flex-col border-l border-gray-200 h-full">
//                 <button
//                   type="button"
//                   onClick={handleIncreaseQty}
//                   disabled={isOutOfStock || quantity >= stock}
//                   aria-label="Increase quantity"
//                   className="flex-1 px-2 flex items-center justify-center text-gray-500 hover:text-gray-800 hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
//                 >
//                   <LuPlus className="w-4 h-4" />
//                 </button>
//                 <button
//                   type="button"
//                   onClick={handleDecreaseQty}
//                   disabled={isOutOfStock || quantity <= 1}
//                   aria-label="Decrease quantity"
//                   className="flex-1 px-2 flex items-center justify-center text-gray-500 hover:text-gray-800 hover:bg-gray-50 border-t border-gray-200 disabled:opacity-40 cursor-pointer"
//                 >
//                   <LuMinus className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={handleAddToCartClick}
//               disabled={isOutOfStock}
//               className="h-11 px-6 rounded-sm bg-[#00a878] hover:bg-[#009268] disabled:bg-gray-300 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
//             >
//               <LuShoppingCart className="w-5 h-5 shrink-0" />
//               <span>{isOutOfStock ? "Out of Stock" : "Add to Cart"}</span>
//             </button>

//             <button
//               type="button"
//               onClick={() => setIsWishlisted((prev) => !prev)}
//               aria-label={
//                 isWishlisted ? "Remove from wishlist" : "Add to wishlist"
//               }
//               aria-pressed={isWishlisted}
//               className={`w-11 h-11 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
//                 isWishlisted
//                   ? "bg-rose-50 border-rose-200 text-rose-500"
//                   : "bg-gray-100 hover:bg-gray-200/80 border-transparent text-gray-600"
//               }`}
//             >
//               {isWishlisted ? (
//                 <FaHeart className="w-5 h-5 text-rose-500" />
//               ) : (
//                 <FaRegHeart className="w-5 h-5" />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Tabs: Description & Reviews + Add a review */}
//       <section className="border-t border-gray-200 pt-6 space-y-6">
//         <div className="flex items-center gap-6 border-b border-gray-100">
//           <button
//             type="button"
//             onClick={() => setActiveTab("description")}
//             className={`pb-3 text-sm sm:text-base font-medium transition-colors cursor-pointer border-b-2 -mb-px ${
//               activeTab === "description"
//                 ? "border-[#00a878] text-[#00a878]"
//                 : "border-transparent text-gray-800 hover:text-[#00a878]"
//             }`}
//           >
//             Description
//           </button>

//           <button
//             type="button"
//             onClick={() => setActiveTab("reviews")}
//             className={`pb-3 text-sm sm:text-base font-medium transition-colors cursor-pointer border-b-2 -mb-px ${
//               activeTab === "reviews"
//                 ? "border-[#00a878] text-[#00a878]"
//                 : "border-transparent text-gray-800 hover:text-[#00a878]"
//             }`}
//           >
//             Reviews ({reviewCount})
//           </button>
//         </div>

//         {activeTab === "description" ? (
//           <div className="space-y-3">
//             <div className="max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
//               <p className="text-xs sm:text-sm text-gray-600 leading-relaxed whitespace-pre-line break-words">
//                 {fullDescription}
//               </p>
//             </div>
//           </div>
//         ) : (
//           <div className="space-y-8">
//             <h2 className="text-sm sm:text-base font-semibold text-gray-900">
//               Customer questions &amp; answers
//             </h2>

//             <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar space-y-6">
//               {reviews.map((rev) => (
//                 <div
//                   key={rev.id}
//                   className="flex items-start justify-between gap-4 pb-6 border-b border-gray-100 last:border-b-0 last:pb-0"
//                 >
//                   <div className="flex items-start gap-4 min-w-0">
//                     <div
//                       className={`w-11 h-11 rounded-full text-white text-xs font-semibold flex items-center justify-center shrink-0 ${
//                         rev.badgeBg || "bg-[#10b981]"
//                       }`}
//                     >
//                       {getInitials(rev.author)}
//                     </div>

//                     <div className="space-y-1 min-w-0">
//                       <p className="text-xs sm:text-sm font-semibold text-gray-900">
//                         {rev.author}
//                       </p>
//                       <p className="text-xs text-gray-400">{rev.date}</p>
//                       <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pt-1">
//                         {rev.comment}
//                       </p>
//                     </div>
//                   </div>

//                   <div
//                     className="flex items-center gap-0.5 shrink-0 pt-0.5"
//                     aria-label={`${rev.rating} out of 5 stars`}
//                   >
//                     {Array.from({ length: 5 }).map((_, idx) => (
//                       <FaStar
//                         key={idx}
//                         className={`w-3.5 h-3.5 ${
//                           idx < (Number(rev.rating) || 0)
//                             ? "text-amber-400"
//                             : "text-gray-200"
//                         }`}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <form onSubmit={handleReviewSubmit} className="space-y-4 pt-2">
//               <h3 className="text-sm sm:text-base font-semibold text-gray-900">
//                 Add a review
//               </h3>

//               <textarea
//                 rows={4}
//                 value={reviewText}
//                 onChange={(e) => {
//                   setReviewText(e.target.value);
//                   if (reviewError) setReviewError("");
//                 }}
//                 placeholder="Write a review"
//                 className="w-full max-w-3xl rounded-md border border-gray-300 px-3.5 py-2.5 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#00a878]"
//               />

//               <div className="flex items-center gap-1">
//                 {Array.from({ length: 5 }).map((_, idx) => {
//                   const starValue = idx + 1;
//                   const activeStar = starValue <= displayRating;
//                   return (
//                     <button
//                       key={starValue}
//                       type="button"
//                       onClick={() => {
//                         setReviewRating(starValue);
//                         if (reviewError) setReviewError("");
//                       }}
//                       onMouseEnter={() => setHoverRating(starValue)}
//                       onMouseLeave={() => setHoverRating(0)}
//                       aria-label={`Rate ${starValue} star${starValue > 1 ? "s" : ""}`}
//                       className="p-0.5 cursor-pointer focus:outline-none"
//                     >
//                       <FaStar
//                         className={`w-4 h-4 transition-colors ${
//                           activeStar ? "text-amber-400" : "text-gray-300"
//                         }`}
//                       />
//                     </button>
//                   );
//                 })}
//               </div>

//               {reviewError && (
//                 <p className="text-xs text-rose-600 font-medium">
//                   {reviewError}
//                 </p>
//               )}

//               <div>
//                 <button
//                   type="submit"
//                   className="px-4 py-2.5 rounded-sm bg-[#00a878] hover:bg-[#009268] text-white text-xs font-semibold tracking-wide uppercase transition-colors cursor-pointer"
//                 >
//                   SUBMIT REVIEW
//                 </button>
//               </div>
//             </form>
//           </div>
//         )}
//       </section>

//       {/* Related Products Section */}
//       {relatedProducts.length > 0 && (
//         <section className="border-t border-gray-200 pt-8 space-y-5">
//           <h2 className="text-base sm:text-lg font-semibold text-gray-900">
//             Related Products
//           </h2>

//           <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
//             {relatedProducts.map((item) => {
//               const itemImg =
//                 (Array.isArray(item?.images) && item.images[0]) ||
//                 item?.image ||
//                 "";
//               const itemPrice = Number(item?.price) || 0;

//               return (
//                 <Link
//                   className="group border border-gray-200 rounded-md p-3 bg-white hover:border-[#00a878] transition-colors flex flex-col justify-between w-[calc(100%-0.75rem)] min-[375px]:w-[calc(50%-0.5rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(20%-0.8rem)] xl:w-[calc(16.666%-0.9rem)]"
//                   href={`/product/${item.id}`}
//                   key={item.id}
//                 >
//                   <div
//                     onContextMenu={(e) => e.preventDefault()}
//                     className="relative aspect-square w-full bg-gray-50 rounded-sm overflow-hidden mb-3"
//                   >
//                     {itemImg ? (
//                       <Image
//                         src={itemImg}
//                         alt={item?.title || "Related product"}
//                         draggable={false}
//                         fill
//                         sizes="(max-width: 375px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
//                         className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
//                       />
//                     ) : null}
//                   </div>

//                   <div className="space-y-1">
//                     <h3 className="text-xs sm:text-sm font-medium text-gray-800 line-clamp-1 group-hover:text-[#00a878] transition-colors">
//                       {item?.title}
//                     </h3>
//                     <p className="text-xs sm:text-sm font-bold text-[#00a878]">
//                       {formatCurrency(itemPrice)}
//                     </p>
//                   </div>
//                 </Link>
//               );
//             })}
//           </div>
//         </section>
//       )}
//     </article>
//   );
// };

// export default ProductDetails;


























































"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaStar, FaHeart, FaRegHeart } from "react-icons/fa";
import { LuShoppingCart, LuMinus, LuPlus } from "react-icons/lu";
import { useDispatch } from "react-redux";
import { addToCart } from "@/app/store/slices/cartSlice";

const formatCurrency = (value) => {
  const num = Number(value);
  return Number.isFinite(num) ? `$${num.toFixed(2)}` : "$0.00";
};

const normalizeOptions = (singleVal, multiVal) => {
  if (Array.isArray(multiVal) && multiVal.length > 0) {
    return multiVal.map((item) => String(item).trim()).filter(Boolean);
  }
  if (Array.isArray(singleVal) && singleVal.length > 0) {
    return singleVal.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof singleVal === "string" && singleVal.trim()) {
    return singleVal
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

const getColorSwatchStyle = (colorName) => {
  const normalized = String(colorName || "")
    .trim()
    .toLowerCase();
  const map = {
    black: "#111827",
    white: "#f9fafb",
    red: "#ef4444",
    green: "#10b981",
    emerald: "#059669",
    blue: "#3b82f6",
    yellow: "#eab308",
    orange: "#f97316",
    pink: "#ec4899",
    purple: "#8b5cf6",
    gray: "#6b7280",
    grey: "#6b7280",
    brown: "#92400e",
    navy: "#1e3a8a",
  };
  return map[normalized] || normalized;
};

const getInitials = (name) => {
  const parts = String(name || "Guest")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "GU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const DEFAULT_REVIEWS = [
  {
    id: "rev-1",
    author: "MD MERAJ",
    date: "2025-08-18",
    rating: 5,
    comment:
      "Great quality product with fresh packaging and timely delivery. Matches the description accurately.",
    badgeBg: "bg-[#10b981]",
  },
  {
    id: "rev-2",
    author: "Natinael Ch",
    date: "2025-08-18",
    rating: 5,
    comment:
      "Very satisfied with the overall experience. Worth the price and easy to order.",
    badgeBg: "bg-[#c93b2b]",
  },
];

const ProductDetails = ({
  product,
  relatedProducts = [],
  onAddToCart,
}) => {
  const dispatch = useDispatch();
  const safeProduct = product && typeof product === "object" ? product : null;

  const images = useMemo(() => {
    if (!safeProduct) return [];
    if (Array.isArray(safeProduct.images) && safeProduct.images.length > 0) {
      return safeProduct.images.filter(Boolean);
    }
    return safeProduct.image ? [safeProduct.image] : [];
  }, [safeProduct]);

  const sizeOptions = useMemo(
    () => normalizeOptions(safeProduct?.size, safeProduct?.sizes),
    [safeProduct?.size, safeProduct?.sizes]
  );

  const colorOptions = useMemo(
    () => normalizeOptions(safeProduct?.color, safeProduct?.colors),
    [safeProduct?.color, safeProduct?.colors]
  );

  // ✅ relatedProducts এখন প্যারেন্ট থেকে প্রপ্স হিসেবে আসে
  const relatedList = useMemo(
    () => (Array.isArray(relatedProducts) ? relatedProducts.slice(0, 6) : []),
    [relatedProducts]
  );

  const price = Number(safeProduct?.price) || 0;
  const oldPrice = Number(safeProduct?.oldPrice) || 0;
  const rawDiscount = Number(safeProduct?.discount) || 0;
  const stock = Math.max(0, Number(safeProduct?.stock) || 0);
  const isOutOfStock = stock <= 0;

  const computedDiscount = useMemo(() => {
    if (rawDiscount > 0) return Math.round(rawDiscount);
    if (oldPrice > price && price > 0) {
      return Math.round(((oldPrice - price) / oldPrice) * 100);
    }
    return 0;
  }, [rawDiscount, oldPrice, price]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(sizeOptions[0] || "");
  const [selectedColor, setSelectedColor] = useState(colorOptions[0] || "");
  const [quantity, setQuantity] = useState(isOutOfStock ? 0 : 1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const [activeTab, setActiveTab] = useState("description");

  const initialReviews = useMemo(() => {
    if (Array.isArray(safeProduct?.reviews) && safeProduct.reviews.length > 0) {
      return safeProduct.reviews;
    }
    return DEFAULT_REVIEWS;
  }, [safeProduct]);

  const [reviews, setReviews] = useState(initialReviews);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewError, setReviewError] = useState("");

  if (!safeProduct) {
    return (
      <div className="border border-gray-200 rounded-lg p-8 text-center bg-gray-50">
        <p className="text-base font-semibold text-gray-800">
          Product details are unavailable.
        </p>
      </div>
    );
  }

  const rating = Math.max(0, Math.min(5, Number(safeProduct.rating) || 0));
  const reviewCount =
    Array.isArray(safeProduct.reviews) && safeProduct.reviews.length > 0
      ? reviews.length
      : Math.max(0, Number(safeProduct.reviewCount) || 0);
  const currentImage = images[activeIndex] || images[0] || "";
  const activeSize = selectedSize || sizeOptions[0] || "";
  const activeColor = selectedColor || colorOptions[0] || "";

  const fullDescription =
    safeProduct.description ||
    "Freshly sourced quality product carefully packed to preserve taste, aroma, and nutritional value.";

  const handleDecreaseQty = () => {
    if (isOutOfStock) return;
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncreaseQty = () => {
    if (isOutOfStock) return;
    setQuantity((prev) => Math.min(stock, Math.max(1, prev) + 1));
  };

  const handleQtyInputChange = (e) => {
    if (isOutOfStock) return;
    const raw = parseInt(e.target.value, 10);
    if (Number.isNaN(raw) || raw < 1) {
      setQuantity(1);
      return;
    }
    if (raw > stock) {
      setQuantity(stock);
      return;
    }
    setQuantity(raw);
  };

  const handleAddToCartClick = () => {
    if (isOutOfStock || quantity < 1 || !safeProduct) return;

    dispatch(
      addToCart({
        ...safeProduct,
        quantity,
        selectedSize: activeSize || null,
        selectedColor: activeColor || null,
      })
    );

    if (typeof onAddToCart === "function") {
      onAddToCart(safeProduct, quantity, {
        size: activeSize || null,
        color: activeColor || null,
      });
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    const trimmedComment = reviewText.trim();

    if (!trimmedComment) {
      setReviewError("Please write a review before submitting.");
      return;
    }
    if (reviewRating < 1) {
      setReviewError("Please select a star rating.");
      return;
    }

    const newEntry = {
      id: `rev-${reviews.length + 1}`,
      author: "Customer",
      date: "2025-08-18",
      rating: reviewRating,
      comment: trimmedComment,
      badgeBg: "bg-[#10b981]",
    };

    setReviews((prev) => [...prev, newEntry]);
    setReviewText("");
    setReviewRating(0);
    setHoverRating(0);
    setReviewError("");
  };

  const displayRating = hoverRating || reviewRating;

  return (
    <article className="bg-white text-gray-800 space-y-12">
      {/* Main Single Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Main Image + Thumbnails */}
        <div className="lg:col-span-5 space-y-4 min-w-0">
          <div
            onContextMenu={(e) => e.preventDefault()}
            className="relative aspect-square w-full bg-white border border-gray-200 rounded-md flex items-center justify-center p-6 overflow-hidden"
          >
            {computedDiscount > 0 && (
              <span className="absolute top-3.5 left-3.5 z-10 bg-[#00a878] text-white text-xs font-semibold px-2.5 py-1 rounded-sm">
                {computedDiscount}%
              </span>
            )}

            {currentImage ? (
              <Image
                src={currentImage}
                alt={safeProduct.title || "Product Image"}
                fill
                priority
                draggable={false}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain p-4 transition-transform duration-300 hover:scale-105"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-gray-400 text-xs">
                <span>No Image Available</span>
              </div>
            )}
          </div>

          {images.length > 0 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1 custom-scrollbar">
              {images.map((imgSrc, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={`${imgSrc}-${idx}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onContextMenu={(e) => e.preventDefault()}
                    aria-label={`View image ${idx + 1}`}
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-sm border bg-white p-1.5 transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#00a878] border-2"
                        : "border-gray-200 hover:border-gray-300 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={imgSrc}
                      alt={`${safeProduct.title} thumbnail ${idx + 1}`}
                      fill
                      sizes="80px"
                      className="object-contain p-1"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Title, Meta, Price, Stock, Color, Size & Actions */}
        <div className="lg:col-span-7 space-y-4 min-w-0">
          <h1 className="text-xl sm:text-2xl lg:text-[26px] font-semibold text-gray-900 leading-snug">
            {safeProduct.title}
          </h1>

          {/* Brand, Category & Rating */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-500">
            {safeProduct.brand && (
              <div>
                <span>Brand: </span>
                <strong className="font-semibold text-gray-800">
                  {safeProduct.brand}
                </strong>
              </div>
            )}

            {safeProduct.category && (
              <div>
                <span>Category: </span>
                <strong className="font-semibold text-gray-800">
                  {safeProduct.category}
                </strong>
              </div>
            )}

            <div className="flex items-center gap-1.5">
              <div
                className="flex items-center gap-0.5"
                aria-label={`Rated ${rating} out of 5`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.round(rating)
                        ? "text-amber-400"
                        : "text-gray-200"
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-500">
                {reviewCount > 0
                  ? `Review (${reviewCount})`
                  : "No reviews yet"}
              </span>
            </div>
          </div>

          {/* Price & Stock */}
          <div className="flex flex-wrap items-baseline gap-3 pt-1">
            <span className="text-xl sm:text-2xl font-bold text-[#00a878]">
              {formatCurrency(price)}
            </span>

            {oldPrice > price && (
              <span className="text-sm sm:text-base text-gray-400 line-through">
                {formatCurrency(oldPrice)}
              </span>
            )}

            <span className="text-xs sm:text-sm font-medium ml-1">
              {isOutOfStock ? (
                <span className="text-rose-600 font-semibold">
                  Out of Stock
                </span>
              ) : (
                <>
                  <span className="text-[#00a878] font-semibold">
                    Available In Stock:
                  </span>{" "}
                  <span className="text-[#00a878] font-semibold">
                    {stock.toLocaleString()} Items
                  </span>
                </>
              )}
            </span>
          </div>

          {/* Color Selector */}
          {colorOptions.length > 0 && (
            <div className="pt-1 space-y-2">
              <p className="text-xs sm:text-sm text-gray-600">
                <span>Color: </span>
                <strong className="font-semibold text-gray-900">
                  {activeColor}
                </strong>
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {colorOptions.map((colorItem) => {
                  const isSelected = colorItem === activeColor;
                  return (
                    <button
                      key={colorItem}
                      type="button"
                      onClick={() => setSelectedColor(colorItem)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border text-xs font-medium transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#00a878] bg-[#00a878]/5 text-gray-900 ring-1 ring-[#00a878]"
                          : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-gray-300 shrink-0"
                        style={{
                          backgroundColor: getColorSwatchStyle(colorItem),
                        }}
                      />
                      <span>{colorItem}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {sizeOptions.length > 0 && (
            <div className="pt-1 space-y-2">
              <p className="text-xs sm:text-sm text-gray-600">
                <span>Size: </span>
                <strong className="font-semibold text-gray-900">
                  {activeSize}
                </strong>
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {sizeOptions.map((sizeItem) => {
                  const isSelected = sizeItem === activeSize;
                  return (
                    <button
                      key={sizeItem}
                      type="button"
                      onClick={() => setSelectedSize(sizeItem)}
                      className={`min-w-11 px-3 py-1.5 rounded-sm border text-xs font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#00a878] bg-[#00a878] text-white"
                          : "border-gray-200 bg-white text-gray-700 hover:border-[#00a878]"
                      }`}
                    >
                      {sizeItem}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Weight & Unit */}
          {(safeProduct.weight || safeProduct.unit) && (
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 pt-1">
              {safeProduct.weight && (
                <span>
                  Weight:{" "}
                  <strong className="text-gray-700 font-medium">
                    {safeProduct.weight}
                  </strong>
                </span>
              )}
              {safeProduct.unit && (
                <span>
                  Unit:{" "}
                  <strong className="text-gray-700 font-medium">
                    {safeProduct.unit}
                  </strong>
                </span>
              )}
            </div>
          )}

          {/* Free Shipping Note */}
          {Boolean(safeProduct.freeShipping) && (
            <p className="text-xs font-medium text-[#00a878]">
              Eligible for Free Shipping
            </p>
          )}

          {/* Quantity + Add to Cart + Wishlist */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <div className="inline-flex items-center h-11 border border-gray-200 rounded-sm bg-white overflow-hidden">
              <input
                type="number"
                min={isOutOfStock ? 0 : 1}
                max={stock > 0 ? stock : 0}
                value={quantity}
                onChange={handleQtyInputChange}
                disabled={isOutOfStock}
                aria-label="Quantity"
                className="w-12 h-full text-center text-sm font-medium text-gray-800 focus:outline-none disabled:bg-gray-50 disabled:text-gray-400 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <div className="flex flex-col border-l border-gray-200 h-full">
                <button
                  type="button"
                  onClick={handleIncreaseQty}
                  disabled={isOutOfStock || quantity >= stock}
                  aria-label="Increase quantity"
                  className="flex-1 px-2 flex items-center justify-center text-gray-500 hover:text-gray-800 hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
                >
                  <LuPlus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleDecreaseQty}
                  disabled={isOutOfStock || quantity <= 1}
                  aria-label="Decrease quantity"
                  className="flex-1 px-2 flex items-center justify-center text-gray-500 hover:text-gray-800 hover:bg-gray-50 border-t border-gray-200 disabled:opacity-40 cursor-pointer"
                >
                  <LuMinus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToCartClick}
              disabled={isOutOfStock}
              className="h-11 px-6 rounded-sm bg-[#00a878] hover:bg-[#009268] disabled:bg-gray-300 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <LuShoppingCart className="w-5 h-5 shrink-0" />
              <span>{isOutOfStock ? "Out of Stock" : "Add to Cart"}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsWishlisted((prev) => !prev)}
              aria-label={
                isWishlisted ? "Remove from wishlist" : "Add to wishlist"
              }
              aria-pressed={isWishlisted}
              className={`w-11 h-11 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                isWishlisted
                  ? "bg-rose-50 border-rose-200 text-rose-500"
                  : "bg-gray-100 hover:bg-gray-200/80 border-transparent text-gray-600"
              }`}
            >
              {isWishlisted ? (
                <FaHeart className="w-5 h-5 text-rose-500" />
              ) : (
                <FaRegHeart className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Tabs: Description & Reviews + Add a review */}
      <section className="border-t border-gray-200 pt-6 space-y-6">
        <div className="flex items-center gap-6 border-b border-gray-100">
          <button
            type="button"
            onClick={() => setActiveTab("description")}
            className={`pb-3 text-sm sm:text-base font-medium transition-colors cursor-pointer border-b-2 -mb-px ${
              activeTab === "description"
                ? "border-[#00a878] text-[#00a878]"
                : "border-transparent text-gray-800 hover:text-[#00a878]"
            }`}
          >
            Description
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("reviews")}
            className={`pb-3 text-sm sm:text-base font-medium transition-colors cursor-pointer border-b-2 -mb-px ${
              activeTab === "reviews"
                ? "border-[#00a878] text-[#00a878]"
                : "border-transparent text-gray-800 hover:text-[#00a878]"
            }`}
          >
            Reviews ({reviewCount})
          </button>
        </div>

        {activeTab === "description" ? (
          <div className="space-y-3">
            <div className="max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed whitespace-pre-line break-words">
                {fullDescription}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <h2 className="text-sm sm:text-base font-semibold text-gray-900">
              Customer questions &amp; answers
            </h2>

            <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar space-y-6">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="flex items-start justify-between gap-4 pb-6 border-b border-gray-100 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-full text-white text-xs font-semibold flex items-center justify-center shrink-0 ${
                        rev.badgeBg || "bg-[#10b981]"
                      }`}
                    >
                      {getInitials(rev.author)}
                    </div>

                    <div className="space-y-1 min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-gray-900">
                        {rev.author}
                      </p>
                      <p className="text-xs text-gray-400">{rev.date}</p>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pt-1">
                        {rev.comment}
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex items-center gap-0.5 shrink-0 pt-0.5"
                    aria-label={`${rev.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <FaStar
                        key={idx}
                        className={`w-3.5 h-3.5 ${
                          idx < (Number(rev.rating) || 0)
                            ? "text-amber-400"
                            : "text-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-4 pt-2">
              <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                Add a review
              </h3>

              <textarea
                rows={4}
                value={reviewText}
                onChange={(e) => {
                  setReviewText(e.target.value);
                  if (reviewError) setReviewError("");
                }}
                placeholder="Write a review"
                className="w-full max-w-3xl rounded-md border border-gray-300 px-3.5 py-2.5 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#00a878]"
              />

              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, idx) => {
                  const starValue = idx + 1;
                  const activeStar = starValue <= displayRating;
                  return (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => {
                        setReviewRating(starValue);
                        if (reviewError) setReviewError("");
                      }}
                      onMouseEnter={() => setHoverRating(starValue)}
                      onMouseLeave={() => setHoverRating(0)}
                      aria-label={`Rate ${starValue} star${starValue > 1 ? "s" : ""}`}
                      className="p-0.5 cursor-pointer focus:outline-none"
                    >
                      <FaStar
                        className={`w-4 h-4 transition-colors ${
                          activeStar ? "text-amber-400" : "text-gray-300"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {reviewError && (
                <p className="text-xs text-rose-600 font-medium">
                  {reviewError}
                </p>
              )}

              <div>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-sm bg-[#00a878] hover:bg-[#009268] text-white text-xs font-semibold tracking-wide uppercase transition-colors cursor-pointer"
                >
                  SUBMIT REVIEW
                </button>
              </div>
            </form>
          </div>
        )}
      </section>

      {/* Related Products Section */}
      {relatedList.length > 0 && (
        <section className="border-t border-gray-200 pt-8 space-y-5">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900">
            Related Products
          </h2>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {relatedList.map((item) => {
              const itemImg =
                (Array.isArray(item?.images) && item.images[0]) ||
                item?.image ||
                "";
              const itemPrice = Number(item?.price) || 0;
              const itemOldPrice = Number(item?.oldPrice) || 0;
              const itemDiscount =
                item?.discount ?? item?.discountPercent ?? 0;
              const itemTitle = item?.title || item?.name || "Product";

              return (
                <Link
                  className="group border border-gray-200 rounded-md p-3 bg-white hover:border-[#00a878] transition-colors flex flex-col justify-between w-[calc(100%-0.75rem)] min-[375px]:w-[calc(50%-0.5rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(20%-0.8rem)] xl:w-[calc(16.666%-0.9rem)]"
                  href={`/product?id=${item.id}`}
                  key={item.id}
                >
                  <div
                    onContextMenu={(e) => e.preventDefault()}
                    className="relative aspect-square w-full bg-gray-50 rounded-sm overflow-hidden mb-3"
                  >
                    {itemDiscount > 0 && (
                      <span className="absolute top-2 left-2 z-10 bg-[#00a878] text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-xs">
                        {itemDiscount}%
                      </span>
                    )}
                    {itemImg ? (
                      <Image
                        src={itemImg}
                        alt={itemTitle}
                        draggable={false}
                        fill
                        sizes="(max-width: 375px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
                        className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : null}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xs sm:text-sm font-medium text-gray-800 line-clamp-1 group-hover:text-[#00a878] transition-colors">
                      {itemTitle}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <p className="text-xs sm:text-sm font-bold text-[#00a878]">
                        {formatCurrency(itemPrice)}
                      </p>
                      {itemOldPrice > itemPrice && (
                        <p className="text-[11px] text-gray-400 line-through">
                          {formatCurrency(itemOldPrice)}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
};

export default ProductDetails;