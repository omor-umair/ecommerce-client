// "use client";

// import {
//   LuChevronLeft,
//   LuChevronRight,
//   LuChevronsLeft,
//   LuChevronsRight,
// } from "react-icons/lu";

// const Pagination = ({
//   currentPage = 1,
//   totalPages = 1,
//   onPageChange,
// }) => {
//   const safeTotalPages = Math.max(1, Number(totalPages) || 1);
//   if (safeTotalPages <= 1) return null;

//   const safeCurrentPage = Math.min(
//     Math.max(1, Number(currentPage) || 1),
//     safeTotalPages,
//   );

//   const getPageNumbers = () => {
//     if (safeTotalPages <= 7) {
//       return Array.from({ length: safeTotalPages }, (_, i) => i + 1);
//     }
//     if (safeCurrentPage <= 4) {
//       return [1, 2, 3, 4, 5, "...", safeTotalPages];
//     }
//     if (safeCurrentPage >= safeTotalPages - 3) {
//       return [
//         1,
//         "...",
//         safeTotalPages - 4,
//         safeTotalPages - 3,
//         safeTotalPages - 2,
//         safeTotalPages - 1,
//         safeTotalPages,
//       ];
//     }
//     return [
//       1,
//       "...",
//       safeCurrentPage - 1,
//       safeCurrentPage,
//       safeCurrentPage + 1,
//       "...",
//       safeTotalPages,
//     ];
//   };

//   const handleSelect = (page) => {
//     if (typeof page !== "number") return;
//     if (page < 1 || page > safeTotalPages || page === safeCurrentPage) return;
//     onPageChange?.(page);
//   };

//   return (
//     <nav
//       aria-label="Product Pagination"
//       className="mt-10 pt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 select-none"
//     >
//       {/* First Page */}
//       <button
//         type="button"
//         onClick={() => handleSelect(1)}
//         disabled={safeCurrentPage === 1}
//         aria-label="First page"
//         className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
//       >
//         <LuChevronsLeft className="w-4 h-4" />
//       </button>

//       {/* Previous Page */}
//       <button
//         type="button"
//         onClick={() => handleSelect(safeCurrentPage - 1)}
//         disabled={safeCurrentPage === 1}
//         aria-label="Previous page"
//         className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
//       >
//         <LuChevronLeft className="w-4 h-4" />
//       </button>

//       {/* Page Numbers */}
//       {getPageNumbers().map((page, idx) =>
//         page === "..." ? (
//           <span
//             key={`dots-${idx}`}
//             className="w-8 h-8 flex items-center justify-center text-xs text-gray-400"
//           >
//             ...
//           </span>
//         ) : (
//           <button
//             key={page}
//             type="button"
//             onClick={() => handleSelect(page)}
//             aria-current={safeCurrentPage === page ? "page" : undefined}
//             className={`w-8 h-8 rounded-full text-xs sm:text-sm font-medium flex items-center justify-center transition-colors cursor-pointer ${
//               safeCurrentPage === page
//                 ? "bg-[#00a878] text-white font-semibold shadow-2xs"
//                 : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
//             }`}
//           >
//             {page}
//           </button>
//         ),
//       )}

//       {/* Next Page */}
//       <button
//         type="button"
//         onClick={() => handleSelect(safeCurrentPage + 1)}
//         disabled={safeCurrentPage === safeTotalPages}
//         aria-label="Next page"
//         className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
//       >
//         <LuChevronRight className="w-4 h-4" />
//       </button>

//       {/* Last Page */}
//       <button
//         type="button"
//         onClick={() => handleSelect(safeTotalPages)}
//         disabled={safeCurrentPage === safeTotalPages}
//         aria-label="Last page"
//         className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
//       >
//         <LuChevronsRight className="w-4 h-4" />
//       </button>
//     </nav>
//   );
// };

// export default Pagination;


















