// "use client";

// import { LuChevronLeft, LuChevronRight, LuChevronsLeft, LuChevronsRight } from "react-icons/lu";
// import PageSizeSelector from "./PageSizeSelector";

// const PaginationBar = ({
//   currentPage = 1,
//   totalPages = 1,
//   pageSize = 20,
//   onPageChange,
//   onPageSizeChange,
//   pageSizeOptions,
//   className = "",
// }) => {
//   const safeTotalPages = Math.max(1, Number(totalPages) || 1);
//   const safeCurrentPage = Math.min(
//     Math.max(1, Number(currentPage) || 1),
//     safeTotalPages
//   );

//   const handleSelect = (page) => {
//     if (page < 1 || page > safeTotalPages || page === safeCurrentPage) return;
//     onPageChange?.(page);
//   };

//   return (
//     <div
//       className={`mt-6 pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 ${className}`}
//     >
//       {/* বাম দিক: Rows per page (কাস্টমাইজেবল) */}
//       <div className="w-full sm:w-auto flex justify-center sm:justify-start">
//         <PageSizeSelector
//           pageSize={pageSize}
//           onPageSizeChange={onPageSizeChange}
//           options={pageSizeOptions}
//         />
//       </div>

//       {/* ডান দিক: Page X of Y এবং বাটনসমূহ */}
//       <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-4">
//         <span className="text-sm text-gray-600 whitespace-nowrap">
//           Page <span className="font-semibold text-gray-900">{safeCurrentPage}</span> of <span className="font-semibold text-gray-900">{safeTotalPages}</span>
//         </span>

//         <div className="flex items-center gap-1.5">
//           {/* First Page */}
//           <button
//             type="button"
//             onClick={() => handleSelect(1)}
//             disabled={safeCurrentPage === 1}
//             aria-label="First page"
//             className="w-8 h-8 rounded-md border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
//           >
//             <LuChevronsLeft className="w-4 h-4" />
//           </button>

//           {/* Previous Page */}
//           <button
//             type="button"
//             onClick={() => handleSelect(safeCurrentPage - 1)}
//             disabled={safeCurrentPage === 1}
//             aria-label="Previous page"
//             className="w-8 h-8 rounded-md border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
//           >
//             <LuChevronLeft className="w-4 h-4" />
//           </button>

//           <span className="text-sm text-gray-700 px-1">{safeTotalPages}</span>
        

//           {/* Next Page */}
//           <button
//             type="button"
//             onClick={() => handleSelect(safeCurrentPage + 1)}
//             disabled={safeCurrentPage === safeTotalPages}
//             aria-label="Next page"
//             className="w-8 h-8 rounded-md border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
//           >
//             <LuChevronRight className="w-4 h-4" />
//           </button>

//           {/* Last Page */}
//           <button
//             type="button"
//             onClick={() => handleSelect(safeTotalPages)}
//             disabled={safeCurrentPage === safeTotalPages}
//             aria-label="Last page"
//             className="w-8 h-8 rounded-md border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
//           >
//             <LuChevronsRight className="w-4 h-4" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PaginationBar;













"use client";

import { useState, useEffect } from "react";
import {
  LuChevronLeft,
  LuChevronRight,
  LuChevronsLeft,
  LuChevronsRight,
} from "react-icons/lu";
import PageSizeSelector from "./PageSizeSelector";

const PaginationBar = ({
  currentPage = 1,
  totalPages = 1,
  pageSize = 30,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions,
  className = "",
}) => {
  const safeTotalPages = Math.max(1, Number(totalPages) || 1);
  const safeCurrentPage = Math.min(
    Math.max(1, Number(currentPage) || 1),
    safeTotalPages,
  );

  // ইনপুট ফিল্ডে টাইপ করার জন্য লোকাল স্টেট
  const [inputValue, setInputValue] = useState(String(safeCurrentPage));

  // পেজ পরিবর্তন হলে ইনপুট ভ্যালু আপডেট
  useEffect(() => {
    setInputValue(String(safeCurrentPage));
  }, [safeCurrentPage]);

  const handleSelect = (page) => {
    const target = Math.min(Math.max(1, Number(page) || 1), safeTotalPages);
    if (target === safeCurrentPage) return;
    onPageChange?.(target);
  };

  const handleInputSubmit = (e) => {
    e.preventDefault();
    const num = parseInt(inputValue, 10);
    if (num >= 1 && num <= safeTotalPages) {
      handleSelect(num);
    } else {
      setInputValue(String(safeCurrentPage)); // ভুল হলে আগের অবস্থায় ফিরে যাবে
    }
  };

  const handleInputBlur = () => {
    const num = parseInt(inputValue, 10);
    if (num < 1 || num > safeTotalPages || isNaN(num)) {
      setInputValue(String(safeCurrentPage));
    } else {
      handleSelect(num);
    }
  };

  return (
    <div
      className={`mt-6 pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 ${className}`}
    >
      {/* বাম দিক: Rows per page */}
      <div className="w-full sm:w-auto flex justify-center sm:justify-start">
        <PageSizeSelector
          pageSize={pageSize}
          onPageSizeChange={onPageSizeChange}
          options={pageSizeOptions}
        />
      </div>

      {/* ডান দিক: Page X of Y এবং বাটনসমূহ */}
      <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-3 sm:gap-5">
        <span className="text-sm text-gray-500 whitespace-nowrap hidden sm:block">
          Page <span className="font-semibold text-gray-800">{safeCurrentPage}</span> of{" "}
          <span className="font-semibold text-gray-800">{safeTotalPages}</span>
        </span>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* First Page */}
          <button
            type="button"
            onClick={() => handleSelect(1)}
            disabled={safeCurrentPage === 1}
            aria-label="First page"
            className="w-8 h-8 rounded-md border border-gray-300 bg-white flex items-center justify-center text-gray-500 hover:bg-[#00a878]/10 hover:border-[#00a878]/30 hover:text-[#00a878] disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-gray-200 disabled:hover:text-gray-500 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <LuChevronsLeft className="w-4.5 h-4.5" />
          </button>

          {/* Previous Page */}
          <button
            type="button"
            onClick={() => handleSelect(safeCurrentPage - 1)}
            disabled={safeCurrentPage === 1}
            aria-label="Previous page"
            className="w-8 h-8 rounded-md border border-gray-300 bg-white flex items-center justify-center text-gray-500 hover:bg-[#00a878]/10 hover:border-[#00a878]/30 hover:text-[#00a878] disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-gray-200 disabled:hover:text-gray-500 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <LuChevronLeft className="w-4.5 h-4.5 text-gray-500" />
          </button>

          {/* Middle Input / Current Page Indicator */}
          <form
            onSubmit={handleInputSubmit}
            className="flex items-center"
          >
            <input
              type="number"
              min={1}
              max={safeTotalPages}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onBlur={handleInputBlur}
              className="w-auto h-auto text-center text-sm font-semibold text-gray-700 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
          </form>

          {/* Next Page */}
          <button
            type="button"
            onClick={() => handleSelect(safeCurrentPage + 1)}
            disabled={safeCurrentPage === safeTotalPages}
            aria-label="Next page"
            className="w-8 h-8 rounded-md border border-gray-300 bg-white flex items-center justify-center text-gray-500 hover:bg-[#00a878]/10 hover:border-[#00a878]/30 hover:text-[#00a878] disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-gray-200 disabled:hover:text-gray-500 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <LuChevronRight className="w-4.5 h-4.5 text-gray-500" />
          </button>

          {/* Last Page */}
          <button
            type="button"
            onClick={() => handleSelect(safeTotalPages)}
            disabled={safeCurrentPage === safeTotalPages}
            aria-label="Last page"
            className="w-8 h-8 rounded-md border border-gray-300 bg-white flex items-center justify-center text-gray-500 hover:bg-[#00a878]/10 hover:border-[#00a878]/30 hover:text-[#00a878] disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-gray-200 disabled:hover:text-gray-500 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <LuChevronsRight className="w-4.5 h-4.5 text-border-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaginationBar;