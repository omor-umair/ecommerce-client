// "use client";

// import { useEffect, useRef, useState } from "react";
// import { LuChevronDown, LuCheck, LuPlus } from "react-icons/lu";

// const DEFAULT_OPTIONS = [10, 20, 30, 50, 100];

// const PageSizeSelector = ({
//   pageSize = 40,
//   onPageSizeChange,
//   options = DEFAULT_OPTIONS,
//   allowCustom = true,
//   min = 1,
//   max = 500,
// }) => {
//   const [open, setOpen] = useState(false);
//   const [showCustom, setShowCustom] = useState(false);
//   const [customValue, setCustomValue] = useState("");
//   const wrapperRef = useRef(null);

//   useEffect(() => {
//     const handler = (e) => {
//       if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
//         setOpen(false);
//         setShowCustom(false);
//         setCustomValue("");
//       }
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   const mergedOptions = Array.from(new Set([...options, pageSize])).sort(
//     (a, b) => a - b
//   );

//   const handleSelect = (size) => {
//     onPageSizeChange?.(size);
//     setOpen(false);
//     setShowCustom(false);
//     setCustomValue("");
//   };

//   const handleCustomSubmit = (e) => {
//     e.preventDefault();
//     const num = Number(customValue);
//     if (!num || num < min || num > max) return;
//     onPageSizeChange?.(num);
//     setOpen(false);
//     setShowCustom(false);
//     setCustomValue("");
//   };

//   return (
//     <div className="flex items-center gap-2.5 text-sm text-gray-600">
//       <span className="whitespace-nowrap">Rows per page</span>
      
//       <div ref={wrapperRef} className="relative">
//         <button
//           type="button"
//           onClick={() => setOpen((v) => !v)}
//           aria-haspopup="listbox"
//           aria-expanded={open}
//           className="flex items-center justify-between min-w-[64px] gap-1.5 px-3 py-1.5 rounded-md border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-800 text-sm font-medium transition-colors cursor-pointer"
//         >
//           <span>{pageSize}</span>
//           <LuChevronDown
//             className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-200 ${
//               open ? "rotate-180" : ""
//             }`}
//           />
//         </button>

//         {open && (
//           <div
//             role="listbox"
//             className="absolute bottom-full left-0 mb-1 z-50 w-36 rounded-lg border border-gray-100 bg-white shadow-lg overflow-hidden"
//           >
//             <ul className="max-h-60 overflow-y-auto py-1 custom-scrollbar">
//               {mergedOptions.map((size) => (
//                 <li key={size}>
//                   <button
//                     type="button"
//                     role="option"
//                     aria-selected={pageSize === size}
//                     onClick={() => handleSelect(size)}
//                     className={`w-full flex items-center justify-between px-3 py-1.5 text-left text-sm transition-colors cursor-pointer ${
//                       pageSize === size
//                         ? "bg-[#00a878]/10 text-[#00a878] font-semibold"
//                         : "text-gray-700 hover:bg-gray-50"
//                     }`}
//                   >
//                     <span>{size}</span>
//                     {pageSize === size && <LuCheck className="w-3.5 h-3.5" />}
//                   </button>
//                 </li>
//               ))}
//             </ul>

//             {allowCustom && (
//               <div className="border-t border-gray-100 p-2 bg-gray-50/50">
//                 {!showCustom ? (
//                   <button
//                     type="button"
//                     onClick={() => setShowCustom(true)}
//                     className="w-full flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-md text-[#00a878] hover:bg-[#00a878]/10 text-xs font-semibold transition-colors cursor-pointer"
//                   >
//                     <LuPlus className="w-3.5 h-3.5" />
//                     Custom
//                   </button>
//                 ) : (
//                   <form
//                     onSubmit={handleCustomSubmit}
//                     className="flex items-center gap-1"
//                   >
//                     <input
//                       type="number"
//                       min={min}
//                       max={max}
//                       value={customValue}
//                       onChange={(e) => setCustomValue(e.target.value)}
//                       placeholder={`${min}-${max}`}
//                       autoFocus
//                       className="w-full min-w-0 px-2 py-1 text-sm rounded border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#00a878]"
//                     />
//                     <button
//                       type="submit"
//                       className="shrink-0 px-2 py-1 rounded bg-[#00a878] text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
//                     >
//                       OK
//                     </button>
//                   </form>
//                 )}
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default PageSizeSelector;































"use client";

import { useEffect, useRef, useState } from "react";
import { LuChevronDown, LuCheck, LuPlus } from "react-icons/lu";

const DEFAULT_OPTIONS = [ 10, 20, 30, 40, 50, 100];

const PageSizeSelector = ({
  pageSize = 20,
  onPageSizeChange,
  options = DEFAULT_OPTIONS,
  allowCustom = true,
  min = 1,
  max = 500,
}) => {
  const [open, setOpen] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [customValue, setCustomValue] = useState("");
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
        setShowCustom(false);
        setCustomValue("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const mergedOptions = Array.from(new Set([...options, pageSize])).sort(
    (a, b) => a - b
  );

  const handleSelect = (size) => {
    onPageSizeChange?.(size);
    setOpen(false);
    setShowCustom(false);
    setCustomValue("");
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    const num = Number(customValue);
    if (!num || num < min || num > max) return;
    onPageSizeChange?.(num);
    setOpen(false);
    setShowCustom(false);
    setCustomValue("");
  };

  return (
    <div className="flex items-center gap-2.5 text-sm text-gray-600">
      <span className="whitespace-nowrap">Rows per page</span>
      
      <div ref={wrapperRef} className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className="flex items-center justify-between min-w-[64px] gap-1.5 px-3 py-1.5 rounded-md border border-gray-200 bg-white hover:border-[#00a878] hover:text-[#00a878] text-gray-800 text-sm font-medium transition-colors cursor-pointer"
        >
          <span>{pageSize}</span>
          <LuChevronDown
            className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {open && (
          <div
            role="listbox"
            className="absolute bottom-full left-0 mb-1 z-50 w-36 rounded-lg border border-gray-100 bg-white shadow-lg overflow-hidden"
          >
            <ul className="max-h-60 overflow-y-auto py-1 custom-scrollbar">
              {mergedOptions.map((size) => (
                <li key={size}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={pageSize === size}
                    onClick={() => handleSelect(size)}
                    className={`w-full flex items-center justify-between px-3 py-1.5 text-left text-sm transition-colors cursor-pointer ${
                      pageSize === size
                        ? "bg-[#00a878]/10 text-[#00a878] font-semibold"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span>{size}</span>
                    {pageSize === size && <LuCheck className="w-3.5 h-3.5 text-[#00a878]" />}
                  </button>
                </li>
              ))}
            </ul>

            {allowCustom && (
              <div className="border-t border-gray-100 p-2 bg-gray-50/50">
                {!showCustom ? (
                  <button
                    type="button"
                    onClick={() => setShowCustom(true)}
                    className="w-full flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-md text-[#00a878] hover:bg-[#00a878]/10 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <LuPlus className="w-3.5 h-3.5" />
                    Custom
                  </button>
                ) : (
                  <form
                    onSubmit={handleCustomSubmit}
                    className="flex items-center gap-1"
                  >
                    <input
                      type="number"
                      min={min}
                      max={max}
                      value={customValue}
                      onChange={(e) => setCustomValue(e.target.value)}
                      placeholder={`${min}-${max}`}
                      autoFocus
                      className="w-full min-w-0 px-2 py-1 text-sm rounded border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#00a878]"
                    />
                    <button
                      type="submit"
                      className="shrink-0 px-2 py-1 rounded bg-[#00a878] text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      OK
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageSizeSelector;