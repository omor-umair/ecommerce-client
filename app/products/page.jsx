// "use client";

// import React, { useEffect, useMemo, useRef, useState } from "react";
// import Image from "next/image";
// import Sidebar, { INITIAL_FILTERS } from "@/app/components/Sidebar";
// import Pagination from "@/app/components/Pagination";
// import productsData from "@/app/data/products_2.json";
// import { FaStar } from "react-icons/fa";
// import {
//   LuShoppingCart,
//   LuSlidersHorizontal,
//   LuRotateCcw,
// } from "react-icons/lu";
// import Link from "next/link";

// const COLUMNS_PER_ROW = 5;
// const ROWS_PER_PAGE = 6;
// const ITEMS_PER_PAGE = COLUMNS_PER_ROW * ROWS_PER_PAGE; // 5 x 6 = 30 products per page

// const normalizeCategory = (value) =>
//   String(value || "")
//     .trim()
//     .toLowerCase()
//     .replaceAll(" & ", "-")
//     .replaceAll("&", "-")
//     .replaceAll(/\s+/g, "-");

// const ProductPage = () => {
//   const productsList = useMemo(
//     () => (Array.isArray(productsData) ? productsData : []),
//     [],
//   );

//   const maxPriceLimit = useMemo(() => {
//     const highest = Math.max(
//       100,
//       ...productsList.map((item) => Number(item?.price) || 0),
//     );
//     return Math.ceil(highest);
//   }, [productsList]);

//   const [filters, setFilters] = useState(() => ({
//     ...INITIAL_FILTERS,
//     maxPrice: maxPriceLimit,
//   }));
//   const [sortBy, setSortBy] = useState("default");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
//   const [cartToast, setCartToast] = useState("");
//   const toastTimerRef = useRef(null);

//   useEffect(() => {
//     return () => {
//       if (toastTimerRef.current) {
//         clearTimeout(toastTimerRef.current);
//       }
//     };
//   }, []);

//   const handleFiltersChange = (updater) => {
//     setFilters((prev) =>
//       typeof updater === "function" ? updater(prev) : updater,
//     );
//     setCurrentPage(1);
//   };

//   const handleResetFilters = () => {
//     setFilters({
//       ...INITIAL_FILTERS,
//       maxPrice: maxPriceLimit,
//       availability: { ...INITIAL_FILTERS.availability },
//     });
//     setCurrentPage(1);
//   };

//   const effectiveMaxPrice = Math.min(
//     Number(filters.maxPrice) || 0,
//     maxPriceLimit,
//   );

//   const processedProducts = useMemo(() => {
//     const minDiscountRequired = filters.discount
//       ? parseInt(filters.discount, 10) || 0
//       : 0;

//     const minSelectedRating =
//       Array.isArray(filters.ratings) && filters.ratings.length > 0
//         ? Math.min(...filters.ratings.map((r) => Number(r) || 0))
//         : 0;

//     const selectedCatSet = new Set(
//       (filters.categories || []).map((c) => normalizeCategory(c)),
//     );
//     const selectedBrandSet = new Set(
//       (filters.brands || []).map((b) => String(b).trim().toLowerCase()),
//     );

//     const filtered = productsList.filter((product) => {
//       if (!product || typeof product !== "object") return false;

//       // 1. Category filter
//       if (selectedCatSet.size > 0) {
//         const productCat = normalizeCategory(product.category);
//         if (!selectedCatSet.has(productCat)) {
//           return false;
//         }
//       }

//       // 2. Price filter ($0 to effectiveMaxPrice)
//       const price = Number(product.price) || 0;
//       if (price > effectiveMaxPrice) {
//         return false;
//       }

//       // 3. Brand filter
//       if (selectedBrandSet.size > 0) {
//         const productBrand = String(product.brand || "")
//           .trim()
//           .toLowerCase();
//         if (!selectedBrandSet.has(productBrand)) {
//           return false;
//         }
//       }

//       // 4. Discount filter ("20% or more" -> discount >= 20)
//       if (minDiscountRequired > 0) {
//         let discountValue = Number(product.discount) || 0;
//         const oldPrice = Number(product.oldPrice) || 0;
//         if (!discountValue && oldPrice > price && oldPrice > 0) {
//           discountValue = Math.round(((oldPrice - price) / oldPrice) * 100);
//         }
//         if (discountValue < minDiscountRequired) {
//           return false;
//         }
//       }

//       // 5. Availability & Offers filter
//       const avail = filters.availability || {};
//       if (avail.inStock && (Number(product.stock) || 0) <= 0) {
//         return false;
//       }
//       if (avail.onSale && !Boolean(product.onSale)) {
//         return false;
//       }
//       if (avail.freeShipping && !Boolean(product.freeShipping)) {
//         return false;
//       }

//       // 6. Rating filter ("X stars & up")
//       if (minSelectedRating > 0) {
//         const rating = Number(product.rating) || 0;
//         if (rating < minSelectedRating) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (sortBy === "default") {
//       return filtered;
//     }

//     const sorted = [...filtered];
//     if (sortBy === "name-asc") {
//       sorted.sort((a, b) =>
//         String(a?.title || "").localeCompare(String(b?.title || "")),
//       );
//     } else if (sortBy === "name-desc") {
//       sorted.sort((a, b) =>
//         String(b?.title || "").localeCompare(String(a?.title || "")),
//       );
//     } else if (sortBy === "price-asc") {
//       sorted.sort((a, b) => (Number(a?.price) || 0) - (Number(b?.price) || 0));
//     } else if (sortBy === "price-desc") {
//       sorted.sort((a, b) => (Number(b?.price) || 0) - (Number(a?.price) || 0));
//     }

//     return sorted;
//   }, [productsList, filters, effectiveMaxPrice, sortBy]);

//   const totalPages = Math.max(
//     1,
//     Math.ceil(processedProducts.length / ITEMS_PER_PAGE),
//   );

//   const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

//   const paginatedProducts = useMemo(() => {
//     const start = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
//     return processedProducts.slice(start, start + ITEMS_PER_PAGE);
//   }, [processedProducts, safeCurrentPage]);

//   const handleSortChange = (e) => {
//     setSortBy(e.target.value);
//     setCurrentPage(1);
//   };

//   const handlePageChange = (page) => {
//     setCurrentPage(page);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleAddToCart = (product) => {
//     setCartToast(`${product.title} added to cart!`);
//     if (toastTimerRef.current) {
//       clearTimeout(toastTimerRef.current);
//     }
//     toastTimerRef.current = setTimeout(() => {
//       setCartToast("");
//     }, 2000);
//   };

//   return (
//     <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 bg-white overflow-x-clip">
//       {/* Toast Notification */}
//       {cartToast && (
//         <div className="fixed bottom-5 right-5 z-50 bg-gray-900 text-white text-xs sm:text-sm px-4 py-2.5 rounded-md shadow-lg">
//           {cartToast}
//         </div>
//       )}

//       {/* Main Content Flex Layout */}
//       <div className="flex flex-col lg:flex-row gap-4 items-start">
//         {/* Desktop Sticky Sidebar */}
//         <div className="hidden lg:block w-64 shrink-0 lg:sticky lg:top-23 max-h-[calc(100vh-8rem)] overflow-y-none bg-white border border-gray-200 rounded-lg custom-scrollbar">
//           <Sidebar
//             filters={{ ...filters, maxPrice: effectiveMaxPrice }}
//             onFiltersChange={handleFiltersChange}
//             onResetFilters={handleResetFilters}
//             maxPriceLimit={maxPriceLimit}
//           />
//         </div>

//         {/* Mobile & Medium Screen Drawer Sidebar */}
//         {isMobileSidebarOpen && (
//           <div className="fixed inset-0 z-50 lg:hidden flex">
//             <div
//               onClick={() => setIsMobileSidebarOpen(false)}
//               className="fixed inset-0 bg-slate-950/20 backdrop-blur-sm transition-opacity duration-300"
//             />
//             <div className="relative z-10 w-80 max-w-[85vw] bg-white h-full overflow-y-none shadow-2xl">
//               <Sidebar
//                 filters={{ ...filters, maxPrice: effectiveMaxPrice }}
//                 onFiltersChange={handleFiltersChange}
//                 onResetFilters={handleResetFilters}
//                 maxPriceLimit={maxPriceLimit}
//                 isMobileOpen={true}
//                 onCloseMobile={() => setIsMobileSidebarOpen(false)}
//               />
//             </div>
//           </div>
//         )}

//         {/* Right Products Container */}
//         <div className="flex-1 w-full min-w-0">
//           {/* Top Summary & Sort Bar */}
//           <div className="sticky top-43 lg:top-30 z-30 flex flex-nowrap xs:flex-wrap items-center justify-between gap-3 bg-white border border-gray-200 rounded-md px-3 md:px-4 py-2 mb-5 shadow-2xs">
//             <div className="flex items-center gap-3">
//               <button
//                 type="button"
//                 onClick={() => setIsMobileSidebarOpen(true)}
//                 className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white border border-gray-300 text-xs font-semibold text-gray-700 hover:border-[#00a878] hover:text-[#00a878] transition-colors cursor-pointer"
//               >
//                 <LuSlidersHorizontal className="w-4 h-4 text-[#00a878]" />
//                 <span>Filters</span>
//               </button>

//               <p className="text-xs sm:text-sm text-gray-500">
//                 There are{" "}
//                 <span className="font-medium text-gray-700">
//                   {processedProducts.length}
//                 </span>{" "}
//                 products.
//               </p>
//             </div>

//             <div className="flex items-center gap-2 md:gap-2.5">
//               <label
//                 htmlFor="sortBy"
//                 className="text-xs sm:text-sm text-gray-500 whitespace-nowrap"
//               >
//                 Sort By
//               </label>
//               <select
//                 id="sortBy"
//                 value={sortBy}
//                 onChange={handleSortChange}
//                 className="bg-white border border-gray-200 hover:border-gray-300 rounded-sm px-2.5 md:px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:border-[#00a878] transition-colors cursor-pointer"
//               >
//                 <option value="default">Default</option>
//                 <option value="name-asc">Name, A To Z</option>
//                 <option value="name-desc">Name, Z To A</option>
//                 <option value="price-asc">Price: Low to High</option>
//                 <option value="price-desc">Price: High to Low</option>
//               </select>
//             </div>
//           </div>

//           {/* Empty State */}
//           {paginatedProducts.length === 0 ? (
//             <div className="border border-dashed border-gray-300 rounded-lg py-16 px-4 text-center bg-gray-50/40">
//               <p className="text-base font-semibold text-gray-800 mb-1">
//                 No products match your selected filters
//               </p>
//               <p className="text-xs sm:text-sm text-gray-500 mb-4">
//                 Try changing or resetting your filters.
//               </p>
//               <button
//                 type="button"
//                 onClick={handleResetFilters}
//                 className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#00a878] text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer"
//               >
//                 <LuRotateCcw className="w-3.5 h-3.5" />
//                 <span>Reset Filters</span>
//               </button>
//             </div>
//           ) : (
//             /* Responsive Product Grid:
//                <480px: 1 col | >=480px: 2 cols | md: 4 cols | xl+: 5 cols */
//             <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4">
//               {paginatedProducts.map((product) => {
//                 const firstImage =
//                   Array.isArray(product?.images) && product.images.length > 0
//                     ? product.images[0]
//                     : product?.image || "";

//                 const price = Number(product?.price) || 0;
//                 const oldPrice = Number(product?.oldPrice) || 0;
//                 const ratingValue = Math.floor(Number(product?.rating) || 0);

//                 return (
//                   <Link
//                     key={product.id}
//                     href={`/product/${product.id}`}
//                     className="group border border-gray-200/80 hover:border-[#00a878]/60 rounded-md p-3.5 flex flex-col justify-between transition-all duration-200 hover:shadow-sm min-w-0"
//                   >
//                     <div>
//                       {/* Product Image Box */}
//                       <div className="relative h-36 w-full bg-gray-50 rounded flex items-center justify-center mb-3 overflow-hidden">
//                         {product.badge && (
//                           <span className="absolute top-2 left-2 z-10 bg-[#00a878] text-white text-[10px] font-semibold px-2 py-0.5 rounded-xs">
//                             {product.badge}
//                           </span>
//                         )}

//                         {firstImage ? (
//                           <Image
//                             src={firstImage}
//                             alt={product.title || "Product image"}
//                             fill
//                             sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
//                             className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
//                           />
//                         ) : (
//                           <div className="w-14 h-20 rounded-md bg-amber-100 border border-amber-200 flex flex-col items-center justify-center shadow-2xs">
//                             <span className="text-[10px] font-bold text-amber-800 tracking-wide">
//                               ITEM
//                             </span>
//                             <span className="text-[9px] text-amber-700 mt-0.5">
//                               #{product.id}
//                             </span>
//                           </div>
//                         )}
//                       </div>

//                       {/* Brand */}
//                       <p className="text-xs text-gray-400 mb-1 truncate">
//                         {product.brand}
//                       </p>

//                       {/* Title */}
//                       <h3 className="text-sm font-medium text-gray-800 leading-snug line-clamp-2 min-h-10 group-hover:text-[#00a878] transition-colors">
//                         {product.title}
//                       </h3>

//                       {/* Star Rating */}
//                       <div className="flex items-center gap-1 my-2">
//                         {Array.from({ length: 5 }).map((_, i) => (
//                           <FaStar
//                             key={i}
//                             className={`w-3.5 h-3.5 ${
//                               i < ratingValue
//                                 ? "text-amber-400"
//                                 : "text-gray-200"
//                             }`}
//                           />
//                         ))}
//                       </div>
//                     </div>

//                     {/* Price & Add To Cart */}
//                     <div className="pt-1">
//                       <div className="flex items-baseline gap-2 mb-3">
//                         <span className="text-sm font-bold text-[#00a878]">
//                           ${price.toFixed(2)}
//                         </span>
//                         {oldPrice > price && (
//                           <span className="text-xs text-gray-400 line-through">
//                             ${oldPrice.toFixed(2)}
//                           </span>
//                         )}
//                       </div>

//                       <button
//                         type="button"
//                         onClick={() => handleAddToCart(product)}
//                         className="w-full py-2 px-2.5 rounded-md border border-[#00a878] text-[#00a878] hover:bg-[#00a878] hover:text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors duration-200 cursor-pointer"
//                       >
//                         <LuShoppingCart className="w-3.5 h-3.5 shrink-0" />
//                         <span className="truncate">Add to Cart</span>
//                       </button>
//                     </div>
//                   </Link>
//                 );
//               })}
//             </div>
//           )}

//           {/* Imported Pagination Component */}
//           <Pagination
//             currentPage={safeCurrentPage}
//             totalPages={totalPages}
//             onPageChange={handlePageChange}
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ProductPage;

// "use client";

// import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import Image from "next/image";
// import Link from "next/link";
// import Sidebar, { INITIAL_FILTERS } from "@/app/components/Sidebar";
// import Pagination from "@/app/components/Pagination";
// import productsData from "@/app/data/products_2.json";
// import { FaStar } from "react-icons/fa";
// import {
//   LuShoppingCart,
//   LuSlidersHorizontal,
//   LuRotateCcw,
//   LuX,
// } from "react-icons/lu";

// const COLUMNS_PER_ROW = 5;
// const ROWS_PER_PAGE = 6;
// const ITEMS_PER_PAGE = COLUMNS_PER_ROW * ROWS_PER_PAGE; // 5 x 6 = 30 products per page

// const normalizeCategory = (value) =>
//   String(value || "")
//     .trim()
//     .toLowerCase()
//     .replaceAll(" & ", "-")
//     .replaceAll("&", "-")
//     .replaceAll(/\s+/g, "-");

// const ProductPageContent = () => {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   // [NEW]: URL থেকে ?q=... সার্চ শব্দ নেওয়া
//   const rawSearchText = (searchParams.get("q") || "").trim();
//   const searchQuery = rawSearchText.toLowerCase();

//   const productsList = useMemo(
//     () => (Array.isArray(productsData) ? productsData : []),
//     [],
//   );

//   const maxPriceLimit = useMemo(() => {
//     const highest = Math.max(
//       100,
//       ...productsList.map((item) => Number(item?.price) || 0),
//     );
//     return Math.ceil(highest);
//   }, [productsList]);

//   const [filters, setFilters] = useState(() => ({
//     ...INITIAL_FILTERS,
//     maxPrice: maxPriceLimit,
//   }));
//   const [sortBy, setSortBy] = useState("default");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
//   const [cartToast, setCartToast] = useState("");
//   const toastTimerRef = useRef(null);

//   // [NEW]: নতুন সার্চ করলে ১ নম্বর পেজে নিয়ে আসা
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [searchQuery]);

//   useEffect(() => {
//     return () => {
//       if (toastTimerRef.current) {
//         clearTimeout(toastTimerRef.current);
//       }
//     };
//   }, []);

//   // [NEW]: সার্চ লেখা ক্লিয়ার করার হ্যান্ডলার
//   const handleClearSearch = () => {
//     router.push("/products");
//     setCurrentPage(1);
//   };

//   const handleFiltersChange = (updater) => {
//     setFilters((prev) =>
//       typeof updater === "function" ? updater(prev) : updater,
//     );
//     setCurrentPage(1);
//   };

//   const handleResetFilters = () => {
//     setFilters({
//       ...INITIAL_FILTERS,
//       maxPrice: maxPriceLimit,
//       availability: { ...INITIAL_FILTERS.availability },
//     });
//     setCurrentPage(1);
//     if (rawSearchText) {
//       router.push("/products");
//     }
//   };

//   const effectiveMaxPrice = Math.min(
//     Number(filters.maxPrice) || 0,
//     maxPriceLimit,
//   );

//   const processedProducts = useMemo(() => {
//     const minDiscountRequired = filters.discount
//       ? parseInt(filters.discount, 10) || 0
//       : 0;

//     const minSelectedRating =
//       Array.isArray(filters.ratings) && filters.ratings.length > 0
//         ? Math.min(...filters.ratings.map((r) => Number(r) || 0))
//         : 0;

//     const selectedCatSet = new Set(
//       (filters.categories || []).map((c) => normalizeCategory(c)),
//     );
//     const selectedBrandSet = new Set(
//       (filters.brands || []).map((b) => String(b).trim().toLowerCase()),
//     );

//     const filtered = productsList.filter((product) => {
//       if (!product || typeof product !== "object") return false;

//       // [NEW]: 0. Search query filter (title, brand, category, description)
//       if (searchQuery) {
//         const title = String(product.title || product.name || "").toLowerCase();
//         const brand = String(product.brand || "").toLowerCase();
//         const category = String(product.category || "").toLowerCase();
//         const description = String(product.description || "").toLowerCase();

//         const matchesSearch =
//           title.includes(searchQuery) ||
//           brand.includes(searchQuery) ||
//           category.includes(searchQuery) ||
//           description.includes(searchQuery);

//         if (!matchesSearch) {
//           return false;
//         }
//       }

//       // 1. Category filter
//       if (selectedCatSet.size > 0) {
//         const productCat = normalizeCategory(product.category);
//         if (!selectedCatSet.has(productCat)) {
//           return false;
//         }
//       }

//       // 2. Price filter ($0 to effectiveMaxPrice)
//       const price = Number(product.price) || 0;
//       if (price > effectiveMaxPrice) {
//         return false;
//       }

//       // 3. Brand filter
//       if (selectedBrandSet.size > 0) {
//         const productBrand = String(product.brand || "")
//           .trim()
//           .toLowerCase();
//         if (!selectedBrandSet.has(productBrand)) {
//           return false;
//         }
//       }

//       // 4. Discount filter ("20% or more" -> discount >= 20)
//       if (minDiscountRequired > 0) {
//         let discountValue = Number(product.discount) || 0;
//         const oldPrice = Number(product.oldPrice) || 0;
//         if (!discountValue && oldPrice > price && oldPrice > 0) {
//           discountValue = Math.round(((oldPrice - price) / oldPrice) * 100);
//         }
//         if (discountValue < minDiscountRequired) {
//           return false;
//         }
//       }

//       // 5. Availability & Offers filter
//       const avail = filters.availability || {};
//       if (avail.inStock && (Number(product.stock) || 0) <= 0) {
//         return false;
//       }
//       if (avail.onSale && !Boolean(product.onSale)) {
//         return false;
//       }
//       if (avail.freeShipping && !Boolean(product.freeShipping)) {
//         return false;
//       }

//       // 6. Rating filter ("X stars & up")
//       if (minSelectedRating > 0) {
//         const rating = Number(product.rating) || 0;
//         if (rating < minSelectedRating) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (sortBy === "default") {
//       return filtered;
//     }

//     const sorted = [...filtered];
//     if (sortBy === "name-asc") {
//       sorted.sort((a, b) =>
//         String(a?.title || "").localeCompare(String(b?.title || "")),
//       );
//     } else if (sortBy === "name-desc") {
//       sorted.sort((a, b) =>
//         String(b?.title || "").localeCompare(String(a?.title || "")),
//       );
//     } else if (sortBy === "price-asc") {
//       sorted.sort((a, b) => (Number(a?.price) || 0) - (Number(b?.price) || 0));
//     } else if (sortBy === "price-desc") {
//       sorted.sort((a, b) => (Number(b?.price) || 0) - (Number(a?.price) || 0));
//     }

//     return sorted;
//   }, [productsList, searchQuery, filters, effectiveMaxPrice, sortBy]);

//   const totalPages = Math.max(
//     1,
//     Math.ceil(processedProducts.length / ITEMS_PER_PAGE),
//   );

//   const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

//   const paginatedProducts = useMemo(() => {
//     const start = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
//     return processedProducts.slice(start, start + ITEMS_PER_PAGE);
//   }, [processedProducts, safeCurrentPage]);

//   const handleSortChange = (e) => {
//     setSortBy(e.target.value);
//     setCurrentPage(1);
//   };

//   const handlePageChange = (page) => {
//     setCurrentPage(page);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleAddToCart = (product) => {
//     setCartToast(`${product.title} added to cart!`);
//     if (toastTimerRef.current) {
//       clearTimeout(toastTimerRef.current);
//     }
//     toastTimerRef.current = setTimeout(() => {
//       setCartToast("");
//     }, 2000);
//   };

//   return (
//     <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 bg-white overflow-x-clip">
//       {/* Toast Notification */}
//       {cartToast && (
//         <div className="fixed bottom-5 right-5 z-50 bg-gray-900 text-white text-xs sm:text-sm px-4 py-2.5 rounded-md shadow-lg">
//           {cartToast}
//         </div>
//       )}

//       {/* Main Content Flex Layout */}
//       <div className="flex flex-col lg:flex-row gap-4 items-start">
//         {/* Desktop Sticky Sidebar */}
//         <div className="hidden lg:block w-64 shrink-0 lg:sticky lg:top-23 max-h-[calc(100vh-8rem)] overflow-y-none bg-white border border-gray-200 rounded-lg custom-scrollbar">
//           <Sidebar
//             filters={{ ...filters, maxPrice: effectiveMaxPrice }}
//             onFiltersChange={handleFiltersChange}
//             onResetFilters={handleResetFilters}
//             maxPriceLimit={maxPriceLimit}
//           />
//         </div>

//         {/* Mobile & Medium Screen Drawer Sidebar */}
//         {isMobileSidebarOpen && (
//           <div className="fixed inset-0 z-50 lg:hidden flex">
//             <div
//               onClick={() => setIsMobileSidebarOpen(false)}
//               className="fixed inset-0 bg-slate-950/20 backdrop-blur-sm transition-opacity duration-300"
//             />
//             <div className="relative z-10 w-80 max-w-[85vw] bg-white h-full overflow-y-none shadow-2xl">
//               <Sidebar
//                 filters={{ ...filters, maxPrice: effectiveMaxPrice }}
//                 onFiltersChange={handleFiltersChange}
//                 onResetFilters={handleResetFilters}
//                 maxPriceLimit={maxPriceLimit}
//                 isMobileOpen={true}
//                 onCloseMobile={() => setIsMobileSidebarOpen(false)}
//               />
//             </div>
//           </div>
//         )}

//         {/* Right Products Container */}
//         <div className="flex-1 w-full min-w-0">
//           {/* Top Summary & Sort Bar */}
//           <div className="sticky top-43 lg:top-30 z-30 flex flex-wrap items-center justify-between gap-3 bg-white border border-gray-200 rounded-md px-3 md:px-4 py-2 mb-5 shadow-2xs">
//             <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
//               <button
//                 type="button"
//                 onClick={() => setIsMobileSidebarOpen(true)}
//                 className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white border border-gray-300 text-xs font-semibold text-gray-700 hover:border-[#00a878] hover:text-[#00a878] transition-colors cursor-pointer"
//               >
//                 <LuSlidersHorizontal className="w-4 h-4 text-[#00a878]" />
//                 <span>Filters</span>
//               </button>

//               <p className="text-xs sm:text-sm text-gray-500">
//                 There are{" "}
//                 <span className="font-medium text-gray-700">
//                   {processedProducts.length}
//                 </span>{" "}
//                 products.
//               </p>

//               {/* [NEW]: সার্চ করা শব্দ দেখালে ব্যাজ ও ক্লিয়ার বাটন */}
//               {rawSearchText && (
//                 <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
//                   <span>Search: &ldquo;{rawSearchText}&rdquo;</span>
//                   <button
//                     type="button"
//                     onClick={handleClearSearch}
//                     aria-label="Clear search query"
//                     className="hover:text-emerald-950 cursor-pointer"
//                   >
//                     <LuX className="w-3.5 h-3.5" />
//                   </button>
//                 </span>
//               )}
//             </div>

//             <div className="flex items-center gap-2 md:gap-2.5">
//               <label
//                 htmlFor="sortBy"
//                 className="text-xs sm:text-sm text-gray-500 whitespace-nowrap"
//               >
//                 Sort By
//               </label>
//               <select
//                 id="sortBy"
//                 value={sortBy}
//                 onChange={handleSortChange}
//                 className="bg-white border border-gray-200 hover:border-gray-300 rounded-sm px-2.5 md:px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:border-[#00a878] transition-colors cursor-pointer"
//               >
//                 <option value="default">Default</option>
//                 <option value="name-asc">Name, A To Z</option>
//                 <option value="name-desc">Name, Z To A</option>
//                 <option value="price-asc">Price: Low to High</option>
//                 <option value="price-desc">Price: High to Low</option>
//               </select>
//             </div>
//           </div>

//           {/* Empty State */}
//           {paginatedProducts.length === 0 ? (
//             <div className="border border-dashed border-gray-300 rounded-lg py-16 px-4 text-center bg-gray-50/40">
//               <p className="text-base font-semibold text-gray-800 mb-1">
//                 {rawSearchText
//                   ? `No products found for "${rawSearchText}"`
//                   : "No products match your selected filters"}
//               </p>
//               <p className="text-xs sm:text-sm text-gray-500 mb-4">
//                 Try another keyword, or change/reset your filters.
//               </p>
//               <button
//                 type="button"
//                 onClick={handleResetFilters}
//                 className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#00a878] text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer"
//               >
//                 <LuRotateCcw className="w-3.5 h-3.5" />
//                 <span>Reset Filters</span>
//               </button>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4">
//               {paginatedProducts.map((product) => {
//                 const firstImage =
//                   Array.isArray(product?.images) && product.images.length > 0
//                     ? product.images[0]
//                     : product?.image || "";

//                 const price = Number(product?.price) || 0;
//                 const oldPrice = Number(product?.oldPrice) || 0;
//                 const ratingValue = Math.floor(Number(product?.rating) || 0);

//                 return (
//                   <Link
//                     key={product.id}
//                     href={`/product/${product.id}`}
//                     className="group border border-gray-200/80 hover:border-[#00a878]/60 rounded-md p-3.5 flex flex-col justify-between transition-all duration-200 hover:shadow-sm min-w-0"
//                   >
//                     <div>
//                       <div className="relative h-36 w-full bg-gray-50 rounded flex items-center justify-center mb-3 overflow-hidden">
//                         {product.badge && (
//                           <span className="absolute top-2 left-2 z-10 bg-[#00a878] text-white text-[10px] font-semibold px-2 py-0.5 rounded-xs">
//                             {product.badge}
//                           </span>
//                         )}

//                         {firstImage ? (
//                           <Image
//                             src={firstImage}
//                             alt={product.title || "Product image"}
//                             fill
//                             sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
//                             className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
//                           />
//                         ) : (
//                           <div className="w-14 h-20 rounded-md bg-amber-100 border border-amber-200 flex flex-col items-center justify-center shadow-2xs">
//                             <span className="text-[10px] font-bold text-amber-800 tracking-wide">
//                               ITEM
//                             </span>
//                             <span className="text-[9px] text-amber-700 mt-0.5">
//                               #{product.id}
//                             </span>
//                           </div>
//                         )}
//                       </div>

//                       <p className="text-xs text-gray-400 mb-1 truncate">
//                         {product.brand}
//                       </p>

//                       <h3 className="text-sm font-medium text-gray-800 leading-snug line-clamp-2 min-h-10 group-hover:text-[#00a878] transition-colors">
//                         {product.title}
//                       </h3>

//                       <div className="flex items-center gap-1 my-2">
//                         {Array.from({ length: 5 }).map((_, i) => (
//                           <FaStar
//                             key={i}
//                             className={`w-3.5 h-3.5 ${
//                               i < ratingValue
//                                 ? "text-amber-400"
//                                 : "text-gray-200"
//                             }`}
//                           />
//                         ))}
//                       </div>
//                     </div>

//                     <div className="pt-1">
//                       <div className="flex items-baseline gap-2 mb-3">
//                         <span className="text-sm font-bold text-[#00a878]">
//                           ${price.toFixed(2)}
//                         </span>
//                         {oldPrice > price && (
//                           <span className="text-xs text-gray-400 line-through">
//                             ${oldPrice.toFixed(2)}
//                           </span>
//                         )}
//                       </div>

//                       <button
//                         type="button"
//                         onClick={() => handleAddToCart(product)}
//                         className="w-full py-2 px-2.5 rounded-md border border-[#00a878] text-[#00a878] hover:bg-[#00a878] hover:text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors duration-200 cursor-pointer"
//                       >
//                         <LuShoppingCart className="w-3.5 h-3.5 shrink-0" />
//                         <span className="truncate">Add to Cart</span>
//                       </button>
//                     </div>
//                   </Link>
//                 );
//               })}
//             </div>
//           )}

//           <Pagination
//             currentPage={safeCurrentPage}
//             totalPages={totalPages}
//             onPageChange={handlePageChange}
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default function ProductPage() {
//   return (
//     <Suspense
//       fallback={
//         <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 bg-white">
//           <div className="h-12 w-full bg-gray-100 rounded-md animate-pulse mb-5" />
//           <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4 animate-pulse">
//             {Array.from({ length: 10 }).map((_, idx) => (
//               <div
//                 key={idx}
//                 className="h-72 bg-gray-100 rounded-md border border-gray-200/70"
//               />
//             ))}
//           </div>
//         </section>
//       }
//     >
//       <ProductPageContent />
//     </Suspense>
//   );
// }

// "use client";

// import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import Image from "next/image";
// import Link from "next/link";
// import Sidebar, { INITIAL_FILTERS } from "@/app/components/Sidebar";
// import Pagination from "@/app/components/Pagination";
// import productsData from "@/app/data/products_2.json";
// import { FaStar } from "react-icons/fa";
// import {
//   LuShoppingCart,
//   LuSlidersHorizontal,
//   LuRotateCcw,
//   LuX,
// } from "react-icons/lu";

// const COLUMNS_PER_ROW = 5;
// const ROWS_PER_PAGE = 6;
// const ITEMS_PER_PAGE = COLUMNS_PER_ROW * ROWS_PER_PAGE; // 5 x 6 = 30 products per page

// const normalizeCategory = (value) =>
//   String(value || "")
//     .trim()
//     .toLowerCase()
//     .replaceAll(" & ", "-")
//     .replaceAll("&", "-")
//     .replaceAll(/\s+/g, "-");

// const ProductPageContent = () => {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   // URL থেকে ?q=... সার্চ শব্দ নেওয়া
//   const rawSearchText = (searchParams.get("q") || "").trim();
//   const searchQuery = rawSearchText.toLowerCase();

//   const productsList = useMemo(
//     () => (Array.isArray(productsData) ? productsData : []),
//     [],
//   );

//   const maxPriceLimit = useMemo(() => {
//     const highest = Math.max(
//       100,
//       ...productsList.map((item) => Number(item?.price) || 0),
//     );
//     return Math.ceil(highest);
//   }, [productsList]);

//   const [filters, setFilters] = useState(() => ({
//     ...INITIAL_FILTERS,
//     maxPrice: maxPriceLimit,
//   }));
//   const [sortBy, setSortBy] = useState("default");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [prevSearchQuery, setPrevSearchQuery] = useState(searchQuery);
//   const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
//   const [cartToast, setCartToast] = useState("");
//   const toastTimerRef = useRef(null);

//   // [FIXED]: useEffect ছাড়াই নতুন সার্চ কুয়েরি এলে ১ নম্বর পেজে নিয়ে আসা
//   if (prevSearchQuery !== searchQuery) {
//     setPrevSearchQuery(searchQuery);
//     setCurrentPage(1);
//   }

//   useEffect(() => {
//     return () => {
//       if (toastTimerRef.current) {
//         clearTimeout(toastTimerRef.current);
//       }
//     };
//   }, []);

//   // সার্চ লেখা ক্লিয়ার করার হ্যান্ডলার
//   const handleClearSearch = () => {
//     router.push("/products");
//     setCurrentPage(1);
//   };

//   const handleFiltersChange = (updater) => {
//     setFilters((prev) =>
//       typeof updater === "function" ? updater(prev) : updater,
//     );
//     setCurrentPage(1);
//   };

//   const handleResetFilters = () => {
//     setFilters({
//       ...INITIAL_FILTERS,
//       maxPrice: maxPriceLimit,
//       availability: { ...INITIAL_FILTERS.availability },
//     });
//     setCurrentPage(1);
//     if (rawSearchText) {
//       router.push("/products");
//     }
//   };

//   const effectiveMaxPrice = Math.min(
//     Number(filters.maxPrice) || 0,
//     maxPriceLimit,
//   );

//   const processedProducts = useMemo(() => {
//     const minDiscountRequired = filters.discount
//       ? parseInt(filters.discount, 10) || 0
//       : 0;

//     const minSelectedRating =
//       Array.isArray(filters.ratings) && filters.ratings.length > 0
//         ? Math.min(...filters.ratings.map((r) => Number(r) || 0))
//         : 0;

//     const selectedCatSet = new Set(
//       (filters.categories || []).map((c) => normalizeCategory(c)),
//     );
//     const selectedBrandSet = new Set(
//       (filters.brands || []).map((b) => String(b).trim().toLowerCase()),
//     );

//     const filtered = productsList.filter((product) => {
//       if (!product || typeof product !== "object") return false;

//       // 0. Search query filter (title, brand, category, description)
//       if (searchQuery) {
//         const title = String(product.title || product.name || "").toLowerCase();
//         const brand = String(product.brand || "").toLowerCase();
//         const category = String(product.category || "").toLowerCase();
//         const description = String(product.description || "").toLowerCase();

//         const matchesSearch =
//           title.includes(searchQuery) ||
//           brand.includes(searchQuery) ||
//           category.includes(searchQuery) ||
//           description.includes(searchQuery);

//         if (!matchesSearch) {
//           return false;
//         }
//       }

//       // 1. Category filter
//       if (selectedCatSet.size > 0) {
//         const productCat = normalizeCategory(product.category);
//         if (!selectedCatSet.has(productCat)) {
//           return false;
//         }
//       }

//       // 2. Price filter ($0 to effectiveMaxPrice)
//       const price = Number(product.price) || 0;
//       if (price > effectiveMaxPrice) {
//         return false;
//       }

//       // 3. Brand filter
//       if (selectedBrandSet.size > 0) {
//         const productBrand = String(product.brand || "")
//           .trim()
//           .toLowerCase();
//         if (!selectedBrandSet.has(productBrand)) {
//           return false;
//         }
//       }

//       // 4. Discount filter ("20% or more" -> discount >= 20)
//       if (minDiscountRequired > 0) {
//         let discountValue = Number(product.discount) || 0;
//         const oldPrice = Number(product.oldPrice) || 0;
//         if (!discountValue && oldPrice > price && oldPrice > 0) {
//           discountValue = Math.round(((oldPrice - price) / oldPrice) * 100);
//         }
//         if (discountValue < minDiscountRequired) {
//           return false;
//         }
//       }

//       // 5. Availability & Offers filter
//       const avail = filters.availability || {};
//       if (avail.inStock && (Number(product.stock) || 0) <= 0) {
//         return false;
//       }
//       if (avail.onSale && !Boolean(product.onSale)) {
//         return false;
//       }
//       if (avail.freeShipping && !Boolean(product.freeShipping)) {
//         return false;
//       }

//       // 6. Rating filter ("X stars & up")
//       if (minSelectedRating > 0) {
//         const rating = Number(product.rating) || 0;
//         if (rating < minSelectedRating) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (sortBy === "default") {
//       return filtered;
//     }

//     const sorted = [...filtered];
//     if (sortBy === "name-asc") {
//       sorted.sort((a, b) =>
//         String(a?.title || "").localeCompare(String(b?.title || "")),
//       );
//     } else if (sortBy === "name-desc") {
//       sorted.sort((a, b) =>
//         String(b?.title || "").localeCompare(String(a?.title || "")),
//       );
//     } else if (sortBy === "price-asc") {
//       sorted.sort((a, b) => (Number(a?.price) || 0) - (Number(b?.price) || 0));
//     } else if (sortBy === "price-desc") {
//       sorted.sort((a, b) => (Number(b?.price) || 0) - (Number(a?.price) || 0));
//     }

//     return sorted;
//   }, [productsList, searchQuery, filters, effectiveMaxPrice, sortBy]);

//   const totalPages = Math.max(
//     1,
//     Math.ceil(processedProducts.length / ITEMS_PER_PAGE),
//   );

//   const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

//   const paginatedProducts = useMemo(() => {
//     const start = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
//     return processedProducts.slice(start, start + ITEMS_PER_PAGE);
//   }, [processedProducts, safeCurrentPage]);

//   const handleSortChange = (e) => {
//     setSortBy(e.target.value);
//     setCurrentPage(1);
//   };

//   const handlePageChange = (page) => {
//     setCurrentPage(page);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleAddToCart = (product) => {
//     setCartToast(`${product.title} added to cart!`);
//     if (toastTimerRef.current) {
//       clearTimeout(toastTimerRef.current);
//     }
//     // toastTimerRef.current = setTimeout(() => {
//     //   setCartToast("");
//     // }, 2000);
//   };

//   return (
//     <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 bg-white overflow-x-clip">
//       {/* Toast Notification */}
//       {cartToast && (
//         <div className="fixed bottom-5 right-5 z-50 bg-gray-900 text-white text-xs sm:text-sm px-4 py-2.5 rounded-md shadow-lg">
//           {cartToast}
//         </div>
//       )}

//       {/* Main Content Flex Layout */}
//       <div className="flex flex-col lg:flex-row gap-4 items-start">
//         {/* Desktop Sticky Sidebar */}
//         <div className="hidden lg:block w-64 shrink-0 lg:sticky lg:top-23 max-h-[calc(100vh-8rem)] overflow-y-none bg-white border border-gray-200 rounded-lg custom-scrollbar">
//           <Sidebar
//             filters={{ ...filters, maxPrice: effectiveMaxPrice }}
//             onFiltersChange={handleFiltersChange}
//             onResetFilters={handleResetFilters}
//             maxPriceLimit={maxPriceLimit}
//           />
//         </div>

//         {/* Mobile & Medium Screen Drawer Sidebar */}
//         {isMobileSidebarOpen && (
//           <div className="fixed inset-0 z-50 lg:hidden flex">
//             <div
//               onClick={() => setIsMobileSidebarOpen(false)}
//               className="fixed inset-0 bg-slate-950/20 backdrop-blur-sm transition-opacity duration-300"
//             />
//             <div className="relative z-10 w-80 max-w-[85vw] bg-white h-full overflow-y-none shadow-2xl">
//               <Sidebar
//                 filters={{ ...filters, maxPrice: effectiveMaxPrice }}
//                 onFiltersChange={handleFiltersChange}
//                 onResetFilters={handleResetFilters}
//                 maxPriceLimit={maxPriceLimit}
//                 isMobileOpen={true}
//                 onCloseMobile={() => setIsMobileSidebarOpen(false)}
//               />
//             </div>
//           </div>
//         )}

//         {/* Right Products Container */}
//         <div className="flex-1 w-full min-w-0">
//           {/* Top Summary & Sort Bar */}
//           <div className="sticky top-43 lg:top-30 z-30 flex flex-wrap items-center justify-between gap-3 bg-white border border-gray-200 rounded-md px-3 md:px-4 py-2 mb-5 shadow-2xs">
//             <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
//               <button
//                 type="button"
//                 onClick={() => setIsMobileSidebarOpen(true)}
//                 className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white border border-gray-300 text-xs font-semibold text-gray-700 hover:border-[#00a878] hover:text-[#00a878] transition-colors cursor-pointer"
//               >
//                 <LuSlidersHorizontal className="w-4 h-4 text-[#00a878]" />
//                 <span>Filters</span>
//               </button>

//               <p className="text-xs sm:text-sm text-gray-500">
//                 There are{" "}
//                 <span className="font-medium text-gray-700">
//                   {processedProducts.length}
//                 </span>{" "}
//                 products.
//               </p>

//               {/* সার্চ করা শব্দ দেখালে ব্যাজ ও ক্লিয়ার বাটন */}
//               {rawSearchText && (
//                 <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
//                   <span>Search: &ldquo;{rawSearchText}&rdquo;</span>
//                   <button
//                     type="button"
//                     onClick={handleClearSearch}
//                     aria-label="Clear search query"
//                     className="hover:text-emerald-950 cursor-pointer"
//                   >
//                     <LuX className="w-3.5 h-3.5" />
//                   </button>
//                 </span>
//               )}
//             </div>

//             <div className="flex items-center gap-2 md:gap-2.5">
//               <label
//                 htmlFor="sortBy"
//                 className="text-xs sm:text-sm text-gray-500 whitespace-nowrap"
//               >
//                 Sort By
//               </label>
//               <select
//                 id="sortBy"
//                 value={sortBy}
//                 onChange={handleSortChange}
//                 className="bg-white border border-gray-200 hover:border-gray-300 rounded-sm px-2.5 md:px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:border-[#00a878] transition-colors cursor-pointer"
//               >
//                 <option value="default">Default</option>
//                 <option value="name-asc">Name, A To Z</option>
//                 <option value="name-desc">Name, Z To A</option>
//                 <option value="price-asc">Price: Low to High</option>
//                 <option value="price-desc">Price: High to Low</option>
//               </select>
//             </div>
//           </div>

//           {/* Empty State */}
//           {paginatedProducts.length === 0 ? (
//             <div className="border border-dashed border-gray-300 rounded-lg py-16 px-4 text-center bg-gray-50/40">
//               <p className="text-base font-semibold text-gray-800 mb-1">
//                 {rawSearchText
//                   ? `No products found for "${rawSearchText}"`
//                   : "No products match your selected filters"}
//               </p>
//               <p className="text-xs sm:text-sm text-gray-500 mb-4">
//                 Try another keyword, or change/reset your filters.
//               </p>
//               <button
//                 type="button"
//                 onClick={handleResetFilters}
//                 className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#00a878] text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer"
//               >
//                 <LuRotateCcw className="w-3.5 h-3.5" />
//                 <span>Reset Filters</span>
//               </button>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4">
//               {paginatedProducts.map((product) => {
//                 const firstImage =
//                   Array.isArray(product?.images) && product.images.length > 0
//                     ? product.images[0]
//                     : product?.image || "";

//                 const price = Number(product?.price) || 0;
//                 const oldPrice = Number(product?.oldPrice) || 0;
//                 const ratingValue = Math.floor(Number(product?.rating) || 0);

//                 return (
//                   <Link
//                     key={product.id}
//                     href={`/product/${product.id}`}
//                     className="group border border-gray-200/80 hover:border-[#00a878]/60 rounded-md p-3.5 flex flex-col justify-between transition-all duration-200 hover:shadow-sm min-w-0"
//                   >
//                     <div>
//                       <div className="relative h-36 w-full bg-gray-50 rounded flex items-center justify-center mb-3 overflow-hidden">
//                         {product.badge && (
//                           <span className="absolute top-2 left-2 z-10 bg-[#00a878] text-white text-[10px] font-semibold px-2 py-0.5 rounded-xs">
//                             {product.badge}
//                           </span>
//                         )}

//                         {firstImage ? (
//                           <Image
//                             src={firstImage}
//                             alt={product.title || "Product image"}
//                             fill
//                             sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
//                             className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
//                           />
//                         ) : (
//                           <div className="w-14 h-20 rounded-md bg-amber-100 border border-amber-200 flex flex-col items-center justify-center shadow-2xs">
//                             <span className="text-[10px] font-bold text-amber-800 tracking-wide">
//                               ITEM
//                             </span>
//                             <span className="text-[9px] text-amber-700 mt-0.5">
//                               #{product.id}
//                             </span>
//                           </div>
//                         )}
//                       </div>

//                       <p className="text-xs text-gray-400 mb-1 truncate">
//                         {product.brand}
//                       </p>

//                       <h3 className="text-sm font-medium text-gray-800 leading-snug line-clamp-2 min-h-10 group-hover:text-[#00a878] transition-colors">
//                         {product.title}
//                       </h3>

//                       <div className="flex items-center gap-1 my-2">
//                         {Array.from({ length: 5 }).map((_, i) => (
//                           <FaStar
//                             key={i}
//                             className={`w-3.5 h-3.5 ${
//                               i < ratingValue
//                                 ? "text-amber-400"
//                                 : "text-gray-200"
//                             }`}
//                           />
//                         ))}
//                       </div>
//                     </div>

//                     <div className="pt-1">
//                       <div className="flex items-baseline gap-2 mb-3">
//                         <span className="text-sm font-bold text-[#00a878]">
//                           ${price.toFixed(2)}
//                         </span>
//                         {oldPrice > price && (
//                           <span className="text-xs text-gray-400 line-through">
//                             ${oldPrice.toFixed(2)}
//                           </span>
//                         )}
//                       </div>

//                       <button
//                         type="button"
//                         onClick={() => handleAddToCart(product)}
//                         className="w-full py-2 px-2.5 rounded-md border border-[#00a878] text-[#00a878] hover:bg-[#00a878] hover:text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors duration-200 cursor-pointer"
//                       >
//                         <LuShoppingCart className="w-3.5 h-3.5 shrink-0" />
//                         <span className="truncate">Add to Cart</span>
//                       </button>
//                     </div>
//                   </Link>
//                 );
//               })}
//             </div>
//           )}

//           <Pagination
//             currentPage={safeCurrentPage}
//             totalPages={totalPages}
//             onPageChange={handlePageChange}
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default function ProductPage() {
//   return (
//     <Suspense
//       fallback={
//         <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 bg-white">
//           <div className="h-12 w-full bg-gray-100 rounded-md animate-pulse mb-5" />
//           <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4 animate-pulse">
//             {Array.from({ length: 10 }).map((_, idx) => (
//               <div
//                 key={idx}
//                 className="h-72 bg-gray-100 rounded-md border border-gray-200/70"
//               />
//             ))}
//           </div>
//         </section>
//       }
//     >
//       <ProductPageContent />
//     </Suspense>
//   );
// }























// "use client";

// import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import Image from "next/image";
// import Link from "next/link";
// import Sidebar, { INITIAL_FILTERS } from "@/app/components/Sidebar";
// import Pagination from "@/app/components/Pagination";
// import productsData from "@/app/data/products_2.json";
// import { FaStar } from "react-icons/fa";
// import {
//   LuShoppingCart,
//   LuSlidersHorizontal,
//   LuRotateCcw,
//   LuX,
// } from "react-icons/lu";

// const COLUMNS_PER_ROW = 5;
// const ROWS_PER_PAGE = 6;
// const ITEMS_PER_PAGE = COLUMNS_PER_ROW * ROWS_PER_PAGE; // 5 x 6 = 30 products per page

// const normalizeCategory = (value) =>
//   String(value || "")
//     .trim()
//     .toLowerCase()
//     .replaceAll(" & ", "-")
//     .replaceAll("&", "-")
//     .replaceAll(/\s+/g, "-");

// const resolveImageSrc = (src) => {
//   if (typeof src !== "string" || !src.trim()) return "";
//   const trimmed = src.trim();
//   if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
//     return trimmed;
//   }
//   return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
// };

// const ProductPageContent = () => {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   // URL থেকে ?q=... সার্চ শব্দ এবং ?page=... পেজ নম্বর নেওয়া
//   const rawSearchText = (searchParams.get("q") || "").trim();
//   const searchQuery = rawSearchText.toLowerCase();
//   const pageFromUrl = Math.max(
//     1,
//     parseInt(searchParams.get("page") || "1", 10) || 1,
//   );

//   const productsList = useMemo(
//     () => (Array.isArray(productsData) ? productsData : []),
//     [],
//   );

//   const maxPriceLimit = useMemo(() => {
//     const highest = Math.max(
//       100,
//       ...productsList.map((item) => Number(item?.price) || 0),
//     );
//     return Math.ceil(highest);
//   }, [productsList]);

//   const [filters, setFilters] = useState(() => ({
//     ...INITIAL_FILTERS,
//     maxPrice: maxPriceLimit,
//   }));
//   const [sortBy, setSortBy] = useState("default");
//   const [prevSearchQuery, setPrevSearchQuery] = useState(searchQuery);
//   const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
//   const [cartToast, setCartToast] = useState("");
//   const toastTimerRef = useRef(null);

//   const updateUrlPage = (nextPage, { scroll = false } = {}) => {
//     const params = new URLSearchParams(searchParams.toString());
//     if (nextPage <= 1) {
//       params.delete("page");
//     } else {
//       params.set("page", String(nextPage));
//     }
//     const queryString = params.toString();
//     router.replace(queryString ? `/products?${queryString}` : "/products", {
//       scroll,
//     });
//   };

//   // নতুন সার্চ কুয়েরি এলে ১ নম্বর পেজে নিয়ে আসা
//   if (prevSearchQuery !== searchQuery) {
//     setPrevSearchQuery(searchQuery);
//     if (pageFromUrl !== 1) {
//       const params = new URLSearchParams(searchParams.toString());
//       params.delete("page");
//       const queryString = params.toString();
//       router.replace(queryString ? `/products?${queryString}` : "/products", {
//         scroll: false,
//       });
//     }
//   }

//   useEffect(() => {
//     return () => {
//       if (toastTimerRef.current) {
//         clearTimeout(toastTimerRef.current);
//       }
//     };
//   }, []);

//   // সার্চ লেখা ক্লিয়ার করার হ্যান্ডলার
//   const handleClearSearch = () => {
//     const params = new URLSearchParams(searchParams.toString());
//     params.delete("q");
//     params.delete("page");
//     const queryString = params.toString();
//     router.push(queryString ? `/products?${queryString}` : "/products");
//   };

//   const handleFiltersChange = (updater) => {
//     setFilters((prev) =>
//       typeof updater === "function" ? updater(prev) : updater,
//     );
//     updateUrlPage(1, { scroll: false });
//   };

//   const handleResetFilters = () => {
//     setFilters({
//       ...INITIAL_FILTERS,
//       maxPrice: maxPriceLimit,
//       availability: { ...INITIAL_FILTERS.availability },
//     });
//     if (rawSearchText || pageFromUrl > 1) {
//       router.push("/products");
//     }
//   };

//   const effectiveMaxPrice = Math.min(
//     Number(filters.maxPrice) || 0,
//     maxPriceLimit,
//   );

//   const processedProducts = useMemo(() => {
//     const minDiscountRequired = filters.discount
//       ? parseInt(filters.discount, 10) || 0
//       : 0;

//     const minSelectedRating =
//       Array.isArray(filters.ratings) && filters.ratings.length > 0
//         ? Math.min(...filters.ratings.map((r) => Number(r) || 0))
//         : 0;

//     const selectedCatSet = new Set(
//       (filters.categories || []).map((c) => normalizeCategory(c)),
//     );
//     const selectedBrandSet = new Set(
//       (filters.brands || []).map((b) => String(b).trim().toLowerCase()),
//     );

//     const filtered = productsList.filter((product) => {
//       if (!product || typeof product !== "object") return false;

//       // 0. Search query filter (title, brand, category, description)
//       if (searchQuery) {
//         const title = String(product.title || product.name || "").toLowerCase();
//         const brand = String(product.brand || "").toLowerCase();
//         const category = String(product.category || "").toLowerCase();
//         const description = String(product.description || "").toLowerCase();

//         const matchesSearch =
//           title.includes(searchQuery) ||
//           brand.includes(searchQuery) ||
//           category.includes(searchQuery) ||
//           description.includes(searchQuery);

//         if (!matchesSearch) {
//           return false;
//         }
//       }

//       // 1. Category filter
//       if (selectedCatSet.size > 0) {
//         const productCat = normalizeCategory(product.category);
//         if (!selectedCatSet.has(productCat)) {
//           return false;
//         }
//       }

//       // 2. Price filter ($0 to effectiveMaxPrice)
//       const price = Number(product.price) || 0;
//       if (price > effectiveMaxPrice) {
//         return false;
//       }

//       // 3. Brand filter
//       if (selectedBrandSet.size > 0) {
//         const productBrand = String(product.brand || "")
//           .trim()
//           .toLowerCase();
//         if (!selectedBrandSet.has(productBrand)) {
//           return false;
//         }
//       }

//       // 4. Discount filter ("20% or more" -> discount >= 20)
//       if (minDiscountRequired > 0) {
//         let discountValue = Number(product.discount) || 0;
//         const oldPrice = Number(product.oldPrice) || 0;
//         if (!discountValue && oldPrice > price && oldPrice > 0) {
//           discountValue = Math.round(((oldPrice - price) / oldPrice) * 100);
//         }
//         if (discountValue < minDiscountRequired) {
//           return false;
//         }
//       }

//       // 5. Availability & Offers filter
//       const avail = filters.availability || {};
//       if (avail.inStock && (Number(product.stock) || 0) <= 0) {
//         return false;
//       }
//       if (avail.onSale && !Boolean(product.onSale)) {
//         return false;
//       }
//       if (avail.freeShipping && !Boolean(product.freeShipping)) {
//         return false;
//       }

//       // 6. Rating filter ("X stars & up")
//       if (minSelectedRating > 0) {
//         const rating = Number(product.rating) || 0;
//         if (rating < minSelectedRating) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (sortBy === "default") {
//       return filtered;
//     }

//     const sorted = [...filtered];
//     if (sortBy === "name-asc") {
//       sorted.sort((a, b) =>
//         String(a?.title || "").localeCompare(String(b?.title || "")),
//       );
//     } else if (sortBy === "name-desc") {
//       sorted.sort((a, b) =>
//         String(b?.title || "").localeCompare(String(a?.title || "")),
//       );
//     } else if (sortBy === "price-asc") {
//       sorted.sort((a, b) => (Number(a?.price) || 0) - (Number(b?.price) || 0));
//     } else if (sortBy === "price-desc") {
//       sorted.sort((a, b) => (Number(b?.price) || 0) - (Number(a?.price) || 0));
//     }

//     return sorted;
//   }, [productsList, searchQuery, filters, effectiveMaxPrice, sortBy]);

//   const totalPages = Math.max(
//     1,
//     Math.ceil(processedProducts.length / ITEMS_PER_PAGE),
//   );

//   const safeCurrentPage = Math.min(Math.max(1, pageFromUrl), totalPages);

//   const paginatedProducts = useMemo(() => {
//     const start = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
//     return processedProducts.slice(start, start + ITEMS_PER_PAGE);
//   }, [processedProducts, safeCurrentPage]);

//   const handleSortChange = (e) => {
//     setSortBy(e.target.value);
//     updateUrlPage(1, { scroll: false });
//   };

//   const handlePageChange = (page) => {
//     const targetPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
//     updateUrlPage(targetPage, { scroll: false });
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleAddToCart = (e, product) => {
//     e.preventDefault();
//     e.stopPropagation();

//     setCartToast(`${product.title} added to cart!`);
//     if (toastTimerRef.current) {
//       clearTimeout(toastTimerRef.current);
//     }
//     toastTimerRef.current = setTimeout(() => {
//       setCartToast("");
//     }, 2500);
//   };

//   return (
//     <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 bg-white overflow-x-clip">
//       {/* Toast Notification */}
//       {cartToast && (
//         <div className="fixed bottom-5 right-5 z-50 bg-gray-900 text-white text-xs sm:text-sm px-4 py-2.5 rounded-md shadow-lg">
//           {cartToast}
//         </div>
//       )}

//       {/* Main Content Flex Layout */}
//       <div className="flex flex-col lg:flex-row gap-4 items-start">
//         {/* Desktop Sticky Sidebar */}
//         <div className="hidden lg:block w-64 shrink-0 lg:sticky lg:top-23 max-h-[calc(100vh-8rem)] overflow-y-none bg-white border border-gray-200 rounded-lg custom-scrollbar">
//           <Sidebar
//             filters={{ ...filters, maxPrice: effectiveMaxPrice }}
//             onFiltersChange={handleFiltersChange}
//             onResetFilters={handleResetFilters}
//             maxPriceLimit={maxPriceLimit}
//           />
//         </div>

//         {/* Mobile & Medium Screen Drawer Sidebar */}
//         {isMobileSidebarOpen && (
//           <div className="fixed inset-0 z-50 lg:hidden flex">
//             <div
//               onClick={() => setIsMobileSidebarOpen(false)}
//               className="fixed inset-0 bg-slate-950/20 backdrop-blur-sm transition-opacity duration-300"
//             />
//             <div className="relative z-10 w-80 max-w-[85vw] bg-white h-full overflow-y-none shadow-2xl">
//               <Sidebar
//                 filters={{ ...filters, maxPrice: effectiveMaxPrice }}
//                 onFiltersChange={handleFiltersChange}
//                 onResetFilters={handleResetFilters}
//                 maxPriceLimit={maxPriceLimit}
//                 isMobileOpen={true}
//                 onCloseMobile={() => setIsMobileSidebarOpen(false)}
//               />
//             </div>
//           </div>
//         )}

//         {/* Right Products Container */}
//         <div className="flex-1 w-full min-w-0">
//           {/* Top Summary & Sort Bar */}
//           <div className="sticky top-43 lg:top-30 z-30 flex flex-wrap items-center justify-between gap-3 bg-white border border-gray-200 rounded-md px-3 md:px-4 py-2 mb-5 shadow-2xs">
//             <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
//               <button
//                 type="button"
//                 onClick={() => setIsMobileSidebarOpen(true)}
//                 className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white border border-gray-300 text-xs font-semibold text-gray-700 hover:border-[#00a878] hover:text-[#00a878] transition-colors cursor-pointer"
//               >
//                 <LuSlidersHorizontal className="w-4 h-4 text-[#00a878]" />
//                 <span>Filters</span>
//               </button>

//               <p className="text-xs sm:text-sm text-gray-500">
//                 There are{" "}
//                 <span className="font-medium text-gray-700">
//                   {processedProducts.length}
//                 </span>{" "}
//                 products.
//               </p>

//               {/* সার্চ করা শব্দ দেখালে ব্যাজ ও ক্লিয়ার বাটন */}
//               {rawSearchText && (
//                 <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
//                   <span>Search: &ldquo;{rawSearchText}&rdquo;</span>
//                   <button
//                     type="button"
//                     onClick={handleClearSearch}
//                     aria-label="Clear search query"
//                     className="hover:text-emerald-950 cursor-pointer"
//                   >
//                     <LuX className="w-3.5 h-3.5" />
//                   </button>
//                 </span>
//               )}
//             </div>

//             <div className="flex items-center gap-2 md:gap-2.5">
//               <label
//                 htmlFor="sortBy"
//                 className="text-xs sm:text-sm text-gray-500 whitespace-nowrap"
//               >
//                 Sort By
//               </label>
//               <select
//                 id="sortBy"
//                 value={sortBy}
//                 onChange={handleSortChange}
//                 className="bg-white border border-gray-200 hover:border-gray-300 rounded-sm px-2.5 md:px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:border-[#00a878] transition-colors cursor-pointer"
//               >
//                 <option value="default">Default</option>
//                 <option value="name-asc">Name, A To Z</option>
//                 <option value="name-desc">Name, Z To A</option>
//                 <option value="price-asc">Price: Low to High</option>
//                 <option value="price-desc">Price: High to Low</option>
//               </select>
//             </div>
//           </div>

//           {/* Empty State */}
//           {paginatedProducts.length === 0 ? (
//             <div className="border border-dashed border-gray-300 rounded-lg py-16 px-4 text-center bg-gray-50/40">
//               <p className="text-base font-semibold text-gray-800 mb-1">
//                 {rawSearchText
//                   ? `No products found for "${rawSearchText}"`
//                   : "No products match your selected filters"}
//               </p>
//               <p className="text-xs sm:text-sm text-gray-500 mb-4">
//                 Try another keyword, or change/reset your filters.
//               </p>
//               <button
//                 type="button"
//                 onClick={handleResetFilters}
//                 className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#00a878] text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer"
//               >
//                 <LuRotateCcw className="w-3.5 h-3.5" />
//                 <span>Reset Filters</span>
//               </button>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4">
//               {paginatedProducts.map((product) => {
//                 const rawFirstImage =
//                   Array.isArray(product?.images) && product.images.length > 0
//                     ? product.images[0]
//                     : product?.image || "";
//                 const firstImage = resolveImageSrc(rawFirstImage);

//                 const price = Number(product?.price) || 0;
//                 const oldPrice = Number(product?.oldPrice) || 0;
//                 const ratingValue = Math.floor(Number(product?.rating) || 0);

//                 return (
//                   <Link
//                     key={product.id}
//                     href={`/product/${product.id}`}
//                     className="group border border-gray-200/80 hover:border-[#00a878]/60 rounded-md p-3.5 flex flex-col justify-between transition-all duration-200 hover:shadow-sm min-w-0"
//                   >
//                     <div>
//                        <div onContextMenu={(e) => e.preventDefault()} className="relative h-36 w-full bg-gray-50 rounded flex items-center justify-center mb-3 overflow-hidden">{/*  onContextMenu={(e) => e.preventDefault()} it's for can't download image*/}
//                         {product.badge && (
//                           <span className="absolute top-2 left-2 z-10 bg-[#00a878] text-white text-[10px] font-semibold px-2 py-0.5 rounded-xs">
//                             {product.badge}
//                           </span>
//                         )}

//                         {firstImage ? (
//                           <Image
//                             src={firstImage}
//                             alt={product.title || "Product image"}
//                             fill
//                             draggable={false}
//                             sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
//                             className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
//                           />
//                         ) : (
//                           <div className="w-14 h-20 rounded-md bg-amber-100 border border-amber-200 flex flex-col items-center justify-center shadow-2xs">
//                             <span className="text-[10px] font-bold text-amber-800 tracking-wide">
//                               ITEM
//                             </span>
//                             <span className="text-[9px] text-amber-700 mt-0.5">
//                               #{product.id}
//                             </span>
//                           </div>
//                         )}
//                       </div>

//                       <p className="text-xs text-gray-400 mb-1 truncate">
//                         {product.brand}
//                       </p>

//                       <h3 className="text-sm font-medium text-gray-800 leading-snug line-clamp-2 min-h-10 group-hover:text-[#00a878] transition-colors">
//                         {product.title}
//                       </h3>

//                       <div className="flex items-center gap-1 my-2">
//                         {Array.from({ length: 5 }).map((_, i) => (
//                           <FaStar
//                             key={i}
//                             className={`w-3.5 h-3.5 ${
//                               i < ratingValue
//                                 ? "text-amber-400"
//                                 : "text-gray-200"
//                             }`}
//                           />
//                         ))}
//                       </div>
//                     </div>

//                     <div className="pt-1">
//                       <div className="flex items-baseline gap-2 mb-3">
//                         <span className="text-sm font-bold text-[#00a878]">
//                           ${price.toFixed(2)}
//                         </span>
//                         {oldPrice > price && (
//                           <span className="text-xs text-gray-400 line-through">
//                             ${oldPrice.toFixed(2)}
//                           </span>
//                         )}
//                       </div>

//                       <button
//                         type="button"
//                         onClick={(e) => handleAddToCart(e, product)}
//                         className="w-full py-2 px-2.5 rounded-md border border-[#00a878] text-[#00a878] hover:bg-[#00a878] hover:text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors duration-200 cursor-pointer"
//                       >
//                         <LuShoppingCart className="w-3.5 h-3.5 shrink-0" />
//                         <span className="truncate">Add to Cart</span>
//                       </button>
//                     </div>
//                   </Link>
//                 );
//               })}
//             </div>
//           )}

//           <Pagination
//             currentPage={safeCurrentPage}
//             totalPages={totalPages}
//             onPageChange={handlePageChange}
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default function ProductPage() {
//   return (
//     <Suspense
//       fallback={
//         <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 bg-white">
//           <div className="h-12 w-full bg-gray-100 rounded-md animate-pulse mb-5" />
//           <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4 animate-pulse">
//             {Array.from({ length: 10 }).map((_, idx) => (
//               <div
//                 key={idx}
//                 className="h-72 bg-gray-100 rounded-md border border-gray-200/70"
//               />
//             ))}
//           </div>
//         </section>
//       }
//     >
//       <ProductPageContent />
//     </Suspense>
//   );
// }










































"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Sidebar, { INITIAL_FILTERS } from "@/app/components/Sidebar";
import PaginationBar from "@/app/components/pagination/PaginationBar";
import productsData from "@/app/data/products_2.json";
import { FaStar } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { addToCart } from "@/app/store/slices/cartSlice";
import {
  LuShoppingCart,
  LuSlidersHorizontal,
  LuRotateCcw,
  LuX,
} from "react-icons/lu";

const COLUMNS_PER_ROW = 5;
const ROWS_PER_PAGE = 6;
// ✅ CHANGED: ITEMS_PER_PAGE এখন আর ফিক্সড নয় — pageSize state দিয়ে কন্ট্রোল হবে
// const ITEMS_PER_PAGE = COLUMNS_PER_ROW * ROWS_PER_PAGE; // (আর দরকার নেই)
const DEFAULT_PAGE_SIZE = 30; // ✅ NEW: ডিফল্ট page size

const normalizeCategory = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replaceAll(" & ", "-")
    .replaceAll("&", "-")
    .replaceAll(/\s+/g, "-");

const resolveImageSrc = (src) => {
  if (typeof src !== "string" || !src.trim()) return "";
  const trimmed = src.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
};

const ProductPageContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawSearchText = (searchParams.get("q") || "").trim();
  const searchQuery = rawSearchText.toLowerCase();
  const pageFromUrl = Math.max(
    1,
    parseInt(searchParams.get("page") || "1", 10) || 1,
  );

  // ✅ NEW: URL থেকে ?size= পড়া, ভ্যালিড না হলে ডিফল্ট
  const sizeFromUrl = Math.max(
    1,
    parseInt(searchParams.get("size") || String(DEFAULT_PAGE_SIZE), 10) ||
      DEFAULT_PAGE_SIZE,
  );

  // ✅ NEW: pageSize state (URL থেকে initialize)
  const [pageSize, setPageSize] = useState(sizeFromUrl);

  const productsList = useMemo(
    () => (Array.isArray(productsData) ? productsData : []),
    [],
  );

  const maxPriceLimit = useMemo(() => {
    const highest = Math.max(
      100,
      ...productsList.map((item) => Number(item?.price) || 0),
    );
    return Math.ceil(highest);
  }, [productsList]);

  const [filters, setFilters] = useState(() => ({
    ...INITIAL_FILTERS,
    maxPrice: maxPriceLimit,
  }));
  const [sortBy, setSortBy] = useState("default");
  const [prevSearchQuery, setPrevSearchQuery] = useState(searchQuery);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [cartToast, setCartToast] = useState("");
  const toastTimerRef = useRef(null);

  // ✅ NEW: URL-এ page এবং size দুটোই sync করার হেল্পার
  const updateUrlParams = (
    { page, size } = {},
    { scroll = false } = {},
  ) => {
    const params = new URLSearchParams(searchParams.toString());

    if (page !== undefined) {
      if (page <= 1) params.delete("page");
      else params.set("page", String(page));
    }

    if (size !== undefined) {
      if (size === DEFAULT_PAGE_SIZE) params.delete("size");
      else params.set("size", String(size));
    }

    const queryString = params.toString();
    router.replace(queryString ? `/products?${queryString}` : "/products", {
      scroll,
    });
  };

  // পুরনো updateUrlPage রাখা হলো (শুধু page বদলানোর জন্য)
  const updateUrlPage = (nextPage, opts) => updateUrlParams({ page: nextPage }, opts);

  if (prevSearchQuery !== searchQuery) {
    setPrevSearchQuery(searchQuery);
    if (pageFromUrl !== 1) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete("page");
      const queryString = params.toString();
      router.replace(queryString ? `/products?${queryString}` : "/products", {
        scroll: false,
      });
    }
  }

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // ✅ NEW: URL-এ size বদলালে (browser back/forward) state sync
  useEffect(() => {
    if (sizeFromUrl !== pageSize) {
      setPageSize(sizeFromUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sizeFromUrl]);

  const handleClearSearch = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
    params.delete("page");
    const queryString = params.toString();
    router.push(queryString ? `/products?${queryString}` : "/products");
  };

  const handleFiltersChange = (updater) => {
    setFilters((prev) =>
      typeof updater === "function" ? updater(prev) : updater,
    );
    updateUrlPage(1, { scroll: false });
  };

  const handleResetFilters = () => {
    setFilters({
      ...INITIAL_FILTERS,
      maxPrice: maxPriceLimit,
      availability: { ...INITIAL_FILTERS.availability },
    });
    if (rawSearchText || pageFromUrl > 1) {
      router.push("/products");
    }
  };

  const effectiveMaxPrice = Math.min(
    Number(filters.maxPrice) || 0,
    maxPriceLimit,
  );

  const processedProducts = useMemo(() => {
    const minDiscountRequired = filters.discount
      ? parseInt(filters.discount, 10) || 0
      : 0;

    const minSelectedRating =
      Array.isArray(filters.ratings) && filters.ratings.length > 0
        ? Math.min(...filters.ratings.map((r) => Number(r) || 0))
        : 0;

    const selectedCatSet = new Set(
      (filters.categories || []).map((c) => normalizeCategory(c)),
    );
    const selectedBrandSet = new Set(
      (filters.brands || []).map((b) => String(b).trim().toLowerCase()),
    );

    const filtered = productsList.filter((product) => {
      if (!product || typeof product !== "object") return false;

      if (searchQuery) {
        const title = String(product.title || product.name || "").toLowerCase();
        const brand = String(product.brand || "").toLowerCase();
        const category = String(product.category || "").toLowerCase();
        const description = String(product.description || "").toLowerCase();

        const matchesSearch =
          title.includes(searchQuery) ||
          brand.includes(searchQuery) ||
          category.includes(searchQuery) ||
          description.includes(searchQuery);

        if (!matchesSearch) return false;
      }

      if (selectedCatSet.size > 0) {
        const productCat = normalizeCategory(product.category);
        if (!selectedCatSet.has(productCat)) return false;
      }

      const price = Number(product.price) || 0;
      if (price > effectiveMaxPrice) return false;

      if (selectedBrandSet.size > 0) {
        const productBrand = String(product.brand || "")
          .trim()
          .toLowerCase();
        if (!selectedBrandSet.has(productBrand)) return false;
      }

      if (minDiscountRequired > 0) {
        let discountValue = Number(product.discount) || 0;
        const oldPrice = Number(product.oldPrice) || 0;
        if (!discountValue && oldPrice > price && oldPrice > 0) {
          discountValue = Math.round(((oldPrice - price) / oldPrice) * 100);
        }
        if (discountValue < minDiscountRequired) return false;
      }

      const avail = filters.availability || {};
      if (avail.inStock && (Number(product.stock) || 0) <= 0) return false;
      if (avail.onSale && !Boolean(product.onSale)) return false;
      if (avail.freeShipping && !Boolean(product.freeShipping)) return false;

      if (minSelectedRating > 0) {
        const rating = Number(product.rating) || 0;
        if (rating < minSelectedRating) return false;
      }

      return true;
    });

    if (sortBy === "default") return filtered;

    const sorted = [...filtered];
    if (sortBy === "name-asc") {
      sorted.sort((a, b) =>
        String(a?.title || "").localeCompare(String(b?.title || "")),
      );
    } else if (sortBy === "name-desc") {
      sorted.sort((a, b) =>
        String(b?.title || "").localeCompare(String(a?.title || "")),
      );
    } else if (sortBy === "price-asc") {
      sorted.sort((a, b) => (Number(a?.price) || 0) - (Number(b?.price) || 0));
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => (Number(b?.price) || 0) - (Number(a?.price) || 0));
    }

    return sorted;
  }, [productsList, searchQuery, filters, effectiveMaxPrice, sortBy]);

  // ✅ CHANGED: ITEMS_PER_PAGE → pageSize
  const totalPages = Math.max(
    1,
    Math.ceil(processedProducts.length / pageSize),
  );

  const safeCurrentPage = Math.min(Math.max(1, pageFromUrl), totalPages);

  // ✅ CHANGED: ITEMS_PER_PAGE → pageSize
  const paginatedProducts = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return processedProducts.slice(start, start + pageSize);
  }, [processedProducts, safeCurrentPage, pageSize]);

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    updateUrlPage(1, { scroll: false });
  };

  const handlePageChange = (page) => {
    const targetPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
    updateUrlPage(targetPage, { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ✅ NEW: page size বদলানোর হ্যান্ডলার
  const handlePageSizeChange = (nextSize) => {
    const size = Math.max(1, Number(nextSize) || DEFAULT_PAGE_SIZE);
    setPageSize(size);
    // size বদলালে পেজ ১-এ ফিরে যাই, URL-এ দুটোই sync করি
    updateUrlParams({ page: 1, size }, { scroll: false });
  };

  const dispatch = useDispatch();
  const handleAddToCart = (e, product) => {
  //   e.preventDefault();
  // e.stopPropagation();

  // // ✅ Redux-এ ডেটা পাঠান
  // dispatch(
  //   addToCart({
  //     ...product,
  //     quantity: 1, // প্রোডাক্ট পেজ থেকে ডিফল্ট ১টি অ্যাড হবে
  //     selectedSize: null, // প্রোডাক্ট লিস্টে সাইজ/কালার না থাকলে null
  //     selectedColor: null,
  //   })
  // );

  // // ✅ টোস্ট মেসেজ
  // setCartToast(`${product.title} added to cart!`);
  // if (toastTimerRef.current) {
  //   clearTimeout(toastTimerRef.current);
  // }
  // toastTimerRef.current = setTimeout(() => {
  //   setCartToast("");
  // }, 2500);
    e.preventDefault();
    e.stopPropagation();

    setCartToast(`${product.title} added to cart!`);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setCartToast("");
    }, 2500);
  };

  return (
    <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 bg-white overflow-x-clip">
      {cartToast && (
        <div className="fixed bottom-5 right-5 z-50 bg-gray-900 text-white text-xs sm:text-sm px-4 py-2.5 rounded-md shadow-lg">
          {cartToast}
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-4 items-start">
        <div className="hidden lg:block w-64 shrink-0 lg:sticky lg:top-23 max-h-[calc(100vh-8rem)] overflow-y-none bg-white border border-gray-200 rounded-lg custom-scrollbar">
          <Sidebar
            filters={{ ...filters, maxPrice: effectiveMaxPrice }}
            onFiltersChange={handleFiltersChange}
            onResetFilters={handleResetFilters}
            maxPriceLimit={maxPriceLimit}
          />
        </div>

        {isMobileSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              onClick={() => setIsMobileSidebarOpen(false)}
              className="fixed inset-0 bg-slate-950/20 backdrop-blur-sm transition-opacity duration-300"
            />
            <div className="relative z-10 w-80 max-w-[85vw] bg-white h-full overflow-y-none shadow-2xl">
              <Sidebar
                filters={{ ...filters, maxPrice: effectiveMaxPrice }}
                onFiltersChange={handleFiltersChange}
                onResetFilters={handleResetFilters}
                maxPriceLimit={maxPriceLimit}
                isMobileOpen={true}
                onCloseMobile={() => setIsMobileSidebarOpen(false)}
              />
            </div>
          </div>
        )}

        <div className="flex-1 w-full min-w-0">
          <div className="sticky top-43 lg:top-30 z-30 flex flex-wrap items-center justify-between gap-3 bg-white border border-gray-200 rounded-md px-3 md:px-4 py-2 mb-5 shadow-2xs">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white border border-gray-300 text-xs font-semibold text-gray-700 hover:border-[#00a878] hover:text-[#00a878] transition-colors cursor-pointer"
              >
                <LuSlidersHorizontal className="w-4 h-4 text-[#00a878]" />
                <span>Filters</span>
              </button>

              <p className="text-xs sm:text-sm text-gray-500">
                There are{" "}
                <span className="font-medium text-gray-700">
                  {processedProducts.length}
                </span>{" "}
                products.
              </p>

              {rawSearchText && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span>Search: &ldquo;{rawSearchText}&rdquo;</span>
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    aria-label="Clear search query"
                    className="hover:text-emerald-950 cursor-pointer"
                  >
                    <LuX className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 md:gap-2.5">
              <label
                htmlFor="sortBy"
                className="text-xs sm:text-sm text-gray-500 whitespace-nowrap"
              >
                Sort By
              </label>
              <select
                id="sortBy"
                value={sortBy}
                onChange={handleSortChange}
                className="bg-white border border-gray-200 hover:border-gray-300 rounded-sm px-2.5 md:px-3 py-1.5 text-xs sm:text-sm font-medium text-gray-700 focus:outline-none focus:border-[#00a878] transition-colors cursor-pointer"
              >
                <option value="default">Default</option>
                <option value="name-asc">Name, A To Z</option>
                <option value="name-desc">Name, Z To A</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {paginatedProducts.length === 0 ? (
            <div className="border border-dashed border-gray-300 rounded-lg py-16 px-4 text-center bg-gray-50/40">
              <p className="text-base font-semibold text-gray-800 mb-1">
                {rawSearchText
                  ? `No products found for "${rawSearchText}"`
                  : "No products match your selected filters"}
              </p>
              <p className="text-xs sm:text-sm text-gray-500 mb-4">
                Try another keyword, or change/reset your filters.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#00a878] text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer"
              >
                <LuRotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4">
              {paginatedProducts.map((product) => {
                const rawFirstImage =
                  Array.isArray(product?.images) && product.images.length > 0
                    ? product.images[0]
                    : product?.image || "";
                const firstImage = resolveImageSrc(rawFirstImage);

                const price = Number(product?.price) || 0;
                const oldPrice = Number(product?.oldPrice) || 0;
                const ratingValue = Math.floor(Number(product?.rating) || 0);

                return (
                  <Link
                    key={product.id}
                    href={`/product/${product.id}`}
                    className="group border border-gray-200/80 hover:border-[#00a878]/60 rounded-md p-3.5 flex flex-col justify-between transition-all duration-200 hover:shadow-sm min-w-0"
                  >
                    <div>
                      <div
                        onContextMenu={(e) => e.preventDefault()}
                        className="relative h-36 w-full bg-gray-50 rounded flex items-center justify-center mb-3 overflow-hidden"
                      >
                        {product.badge && (
                          <span className="absolute top-2 left-2 z-10 bg-[#00a878] text-white text-[10px] font-semibold px-2 py-0.5 rounded-xs">
                            {product.badge}
                          </span>
                        )}

                        {firstImage ? (
                          <Image
                            src={firstImage}
                            alt={product.title || "Product image"}
                            fill
                            draggable={false}
                            sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
                            className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-14 h-20 rounded-md bg-amber-100 border border-amber-200 flex flex-col items-center justify-center shadow-2xs">
                            <span className="text-[10px] font-bold text-amber-800 tracking-wide">
                              ITEM
                            </span>
                            <span className="text-[9px] text-amber-700 mt-0.5">
                              #{product.id}
                            </span>
                          </div>
                        )}
                      </div>

                      <p className="text-xs text-gray-400 mb-1 truncate">
                        {product.brand}
                      </p>

                      <h3 className="text-sm font-medium text-gray-800 leading-snug line-clamp-2 min-h-10 group-hover:text-[#00a878] transition-colors">
                        {product.title}
                      </h3>

                      <div className="flex items-center gap-1 my-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <FaStar
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < ratingValue
                                ? "text-amber-400"
                                : "text-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="pt-1">
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-sm font-bold text-[#00a878]">
                          ${price.toFixed(2)}
                        </span>
                        {oldPrice > price && (
                          <span className="text-xs text-gray-400 line-through">
                            ${oldPrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleAddToCart(e, product)}
                        className="w-full py-2 px-2.5 rounded-md border border-[#00a878] text-[#00a878] hover:bg-[#00a878] hover:text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors duration-200 cursor-pointer"
                      >
                        <LuShoppingCart className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate capitalize">View Product</span>
                      </button>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* ✅ CHANGED: পুরনো <Pagination> কমেন্ট বাদ, এখন PaginationBar সঠিক props সহ */}
          <PaginationBar
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        </div>
      </div>
    </section>
  );
};

export default function ProductPage() {
  return (
    <Suspense
      fallback={
        <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 bg-white">
          <div className="h-12 w-full bg-gray-100 rounded-md animate-pulse mb-5" />
          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4 animate-pulse">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div
                key={idx}
                className="h-72 bg-gray-100 rounded-md border border-gray-200/70"
              />
            ))}
          </div>
        </section>
      }
    >
      <ProductPageContent />
    </Suspense>
  );
}






































































































// import React, { Suspense } from "react";
// import { getShopProducts } from "@/features/shop/shopProductsService";
// import ProductsClient from "./ProductsClient";

// export const metadata = {
//   title: "Products | Star Market",
//   description: "Browse all products.",
// };

// async function ProductsContent() {
//   const products = await getShopProducts();
//   return <ProductsClient products={products} />;
// }

// export default function ProductsPage() {
//   return (
//     <Suspense
//       fallback={
//         <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 bg-white">
//           <div className="h-12 w-full bg-gray-100 rounded-md animate-pulse mb-5" />
//           <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4 animate-pulse">
//             {Array.from({ length: 10 }).map((_, idx) => (
//               <div
//                 key={idx}
//                 className="h-72 bg-gray-100 rounded-md border border-gray-200/70"
//               />
//             ))}
//           </div>
//         </section>
//       }
//     >
//       <ProductsContent />
//     </Suspense>
//   );
// }