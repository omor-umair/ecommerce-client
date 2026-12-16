// "use client";

// import { LuSearch, LuFilter, LuSettings2, LuChevronDown } from "react-icons/lu";

// export default function OrderFilters({
//   searchQuery, setSearchQuery,
//   filterStatus, setFilterStatus,
//   showFilterDropdown, setShowFilterDropdown,
//   showColumnMenu, setShowColumnMenu,
//   visibleColumns, toggleColumn,
//   minPrice, setMinPrice, maxPrice, setMaxPrice,
//   startDate, setStartDate, endDate, setEndDate,
//   showAdvancedFilter, setShowAdvancedFilter,
// }) {
//   return (
//     <div className="mb-4">
//       <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
//         {/* Left side: Status Filter & Advanced */}
//         <div className="relative flex items-center gap-2">
//           <button
//             onClick={() => setShowFilterDropdown(!showFilterDropdown)}
//             className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
//           >
//             <LuFilter className="w-4 h-4 text-gray-500" />
//             <span>{filterStatus === "All" ? "Filter by Status" : filterStatus}</span>
//             <LuChevronDown className="w-4 h-4 text-gray-400" />
//           </button>
//           {showFilterDropdown && (
//             <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50 py-1">
//               {["All", "Processing", "Delivered", "Cancelled", "Refunded"].map((status) => (
//                 <button
//                   key={status}
//                   onClick={() => { setFilterStatus(status); setShowFilterDropdown(false); }}
//                   className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${filterStatus === status ? "text-[#00a878] font-semibold bg-[#00a878]/5" : "text-gray-700"}`}
//                 >
//                   {status}
//                 </button>
//               ))}
//             </div>
//           )}

//           <button
//             onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
//             className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-md hover:bg-gray-100 transition-colors cursor-pointer"
//           >
//             <LuSettings2 className="w-4 h-4 text-gray-500" />
//             <span>Advanced</span>
//           </button>
//         </div>

//         {/* Right side: Search & Column Toggle */}
//         <div className="flex items-center gap-2">
//           <div className="relative w-full sm:w-64">
//             <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search orders..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878] focus:ring-1 focus:ring-[#00a878] transition-all"
//             />
//           </div>
//           <div className="relative">
//             <button
//               onClick={() => setShowColumnMenu(!showColumnMenu)}
//               className="flex items-center justify-center p-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
//               title="Toggle Columns"
//             >
//               <LuSettings2 className="w-4 h-4" />
//             </button>
//             {showColumnMenu && (
//               <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50 py-1">
//                 <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-100">
//                   Toggle Columns
//                 </div>
//                 {Object.keys(visibleColumns).map((col) => (
//                   <label key={col} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 cursor-pointer text-sm text-gray-700">
//                     <input
//                       type="checkbox"
//                       checked={visibleColumns[col]}
//                       onChange={() => toggleColumn(col)}
//                       className="rounded text-[#00a878] focus:ring-[#00a878]"
//                     />
//                     <span className="capitalize">{col === "orderId" ? "Order ID" : col}</span>
//                   </label>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Advanced Filter Panel */}
//       {showAdvancedFilter && (
//         <div className="mt-3 p-4 bg-gray-50/80 border border-gray-200 rounded-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           <div>
//             <label className="block text-xs font-medium text-gray-600 mb-1.5">Min Price</label>
//             <input type="number" placeholder="0" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878]" />
//           </div>
//           <div>
//             <label className="block text-xs font-medium text-gray-600 mb-1.5">Max Price</label>
//             <input type="number" placeholder="1000" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878]" />
//           </div>
//           <div>
//             <label className="block text-xs font-medium text-gray-600 mb-1.5">Start Date</label>
//             <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878]" />
//           </div>
//           <div>
//             <label className="block text-xs font-medium text-gray-600 mb-1.5">End Date</label>
//             <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878]" />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import React, { useEffect, useRef } from "react";
import {
  LuSearch,
  LuFilter,
  LuSettings2,
  LuChevronDown,
} from "react-icons/lu";

export default function OrderFilters({
  searchQuery, setSearchQuery,
  filterStatus, setFilterStatus,
  showFilterDropdown, setShowFilterDropdown,
  showColumnMenu, setShowColumnMenu,
  visibleColumns, toggleColumn,
  minPrice, setMinPrice, maxPrice, setMaxPrice,
  startDate, setStartDate, endDate, setEndDate,
  showAdvancedFilter, setShowAdvancedFilter,
}) {
  const filterRef = useRef(null);
  const columnRef = useRef(null);

  // ✅ আউটসাইডে ক্লিক করলে ড্রপডাউন বন্ধ হবে
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setShowFilterDropdown(false);
      }
      if (columnRef.current && !columnRef.current.contains(event.target)) {
        setShowColumnMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setShowFilterDropdown, setShowColumnMenu]);

  return (
    <div className="">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Left side: Filter & Advanced */}
        <div className="flex items-center gap-2">
          {/* Filter Dropdown */}
          <div className="relative" ref={filterRef}>
            <button
              onClick={() => setShowFilterDropdown(!showFilterDropdown)}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <LuFilter className="w-4 h-4 text-gray-500" />
              <span>{filterStatus === "All" ? "Filter by Status" : filterStatus}</span>
              <LuChevronDown className="w-4 h-4 text-gray-400" />
            </button>
            {showFilterDropdown && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50 py-1">
                {["All", "Processing", "Delivered", "Cancelled", "Refunded"].map((status) => (
                  <button
                    key={status}
                    onClick={() => { setFilterStatus(status); setShowFilterDropdown(false); }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${filterStatus === status ? "text-[#00a878] font-semibold bg-[#00a878]/5" : "text-gray-700"}`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-md hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <LuSettings2 className="w-4 h-4 text-gray-500" />
            <span>Advanced</span>
          </button>
        </div>

        {/* Right side: Search & Column Toggle */}
        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-64">
            <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878] focus:ring-1 focus:ring-[#00a878] transition-all"
            />
          </div>

          {/* Column Toggle Dropdown */}
          <div className="relative" ref={columnRef}>
            <button
              onClick={() => setShowColumnMenu(!showColumnMenu)}
              className="flex items-center justify-center p-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
              title="Toggle Columns"
            >
              <LuSettings2 className="w-4 h-4" />
            </button>
            {showColumnMenu && (
              <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50 py-1">
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-100">
                  Toggle Columns
                </div>
                {Object.keys(visibleColumns).map((col) => (
                  <label key={col} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 cursor-pointer text-sm text-gray-700">
                    <input
                      type="checkbox"
                      checked={visibleColumns[col]}
                      onChange={() => toggleColumn(col)}
                      className="rounded text-[#00a878] focus:ring-[#00a878]"
                    />
                    <span className="capitalize">{col === "orderId" ? "Order ID" : col}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Advanced Filter Panel */}
      {showAdvancedFilter && (
        <div className="mt-3 p-4 bg-gray-50/80 border border-gray-200 rounded-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Min Price</label>
            <input type="number" placeholder="0" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878]" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Max Price</label>
            <input type="number" placeholder="1000" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878]" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Start Date</label>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878]" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">End Date</label>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878]" />
          </div>
        </div>
      )}
    </div>
  );
}