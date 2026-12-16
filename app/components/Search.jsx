// import Button from "@mui/material/Button";
// import { FaSearch } from "react-icons/fa";

// const Search = () => {
//   return (
//     // <div className="relative bg-gray-200 w-full m-auto h-[41px] rounded-md flex items-center pl-4">
//     <div className="relative bg-gray-200 w-full m-auto h-10.25 rounded-md flex items-center pl-4">
//       <input
//         type="text"
//         className="bg-transparent border-none focus:outline-none w-full h-full pr-12" // ডানদিকে প্যাডিং রাখুন বাটনের জন্য
//         placeholder="Search for products..."
//       />
//       <Button
//         variant="text"
//         sx={{
//           position: 'absolute',
//           right: 4,
//           minWidth: 0, // MUI ডিফল্ট min-width রিসেট করুন
//           width: 45,
//           height: 36,
//           // '@media (min-width: 640px)': { width: 44, height: 36 },   // sm
//           // '@media (min-width: 1024px)': { width: 56, height: 36 },  // lg
//           padding: 0,
//           color: 'text.secondary',
//           '&:hover': { backgroundColor: 'action.hover' },
//         }}
        
//       >
//         <FaSearch className="text-xl" />
//       </Button>
//     </div>
//   );
// };

// export default Search;


// "use client";

// import React, { useState } from "react";
// import { useRouter } from "next/navigation";
// import { FaSearch } from "react-icons/fa";
// import { LuX } from "react-icons/lu";

// const Search = () => {
//   const [query, setQuery] = useState("");
//   const [ripples, setRipples] = useState([]);
//   const router = useRouter();

//   // MUI বাটনের মতো ক্লিক রিপল তৈরি করার হ্যান্ডলার
//   const createRipple = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const size = Math.max(rect.width, rect.height) * 1.4;
//     const x = e.clientX - rect.left - size / 2;
//     const y = e.clientY - rect.top - size / 2;
//     const id = Date.now() + Math.random();

//     setRipples((prev) => [...prev, { id, x, y, size }]);

//     setTimeout(() => {
//       setRipples((prev) => prev.filter((item) => item.id !== id));
//     }, 550);
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     const trimmed = query.trim();
//     router.push(
//       trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products",
//     );
//   };

//   return (
//     <form
//       onSubmit={handleSearch}
//       className="relative bg-gray-200 w-full m-auto h-10 rounded-md flex items-center pl-4 transition-all duration-200 focus-within:bg-gray-100 focus-within:ring-1 focus-within:ring-primary"
//     >
//       <input
//         type="text"
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         className="bg-transparent border-none focus:outline-none w-full h-full pr-20 text-sm text-gray-800 placeholder:text-gray-500"
//         placeholder="Search for products..."
//       />

//       {/* লেখা থাকলে দ্রুত ক্লিয়ার করার বাটন */}
//       {query && (
//         <button
//           type="button"
//           onClick={() => setQuery("")}
//           aria-label="Clear search"
//           className="mr-12 p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-300/60 active:scale-90 transition-all duration-150 cursor-pointer"
//         >
//           <LuX className="w-4 h-4" />
//         </button>
//       )}

//       {/* MUI-এর মতো রিপল, হোভার, অ্যাক্টিভ ও ফোকাস ফিচারসহ সার্চ বাটন */}
//       <button
//         type="submit"
//         onMouseDown={createRipple}
//         aria-label="Search products"
//         className="group absolute right-1 w-[45px] h-[36px] sm:w-[44px] sm:h-[36px] lg:w-[52px] lg:h-[36px] rounded-md flex items-center justify-center overflow-hidden text-gray-600 hover:text-primary hover:bg-gray-300/70 active:bg-gray-300/90 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50 transition-all duration-200 cursor-pointer"
//       >
//         {/* Ripple Layers */}
//         {ripples.map((ripple) => (
//           <span
//             key={ripple.id}
//             style={{
//               width: ripple.size,
//               height: ripple.size,
//               left: ripple.x,
//               top: ripple.y,
//             }}
//             className="pointer-events-none absolute rounded-full bg-emerald-600/20 animate-ping"
//           />
//         ))}

//         <FaSearch className="relative z-10 text-xl transition-transform duration-300 group-hover:hue-rotate-380" />
//       </button>
//     </form>
//   );
// };

// export default Search;





// "use client";

// import React, { useEffect, useState } from "react";
// import { usePathname, useRouter, useSearchParams } from "next/navigation";
// import { FaSearch } from "react-icons/fa";
// import { LuX } from "react-icons/lu";

// const Search = () => {
//   const router = useRouter();
//   const pathname = usePathname();
//   const searchParams = useSearchParams();

//   const urlQuery = searchParams.get("q") || "";
//   const [query, setQuery] = useState(urlQuery);

//   // ব্রাউজারের Back/Forward বা বাইরে থেকে ?q= বদলালে ইনপুট সিঙ্ক রাখা
//   useEffect(() => {
//     setQuery(urlQuery);
//   }, [urlQuery]);

//   // টাইপ করার সাথে সাথে লাইভ সার্চ + খালি হলে অটো রিসেট
//   useEffect(() => {
//     const trimmed = query.trim();

//     // ইতিমধ্যে একই ?q= অবস্থায় থাকলে অপ্রয়োজনীয় রাউটিং এড়ানো
//     if (pathname === "/products" && trimmed === urlQuery.trim()) {
//       return;
//     }

//     const timer = setTimeout(() => {
//       if (trimmed) {
//         router.replace(`/products?q=${encodeURIComponent(trimmed)}`, {
//           scroll: false,
//         });
//       } else if (pathname === "/products" && urlQuery) {
//         // ইনপুট খালি হয়ে গেলে অটো রিসেট
//         router.replace("/products", { scroll: false });
//       }
//     }, 250);

//     return () => clearTimeout(timer);
//   }, [query, urlQuery, pathname, router]);

//   const handleClear = () => {
//     setQuery("");
//     if (pathname === "/products") {
//       router.replace("/products", { scroll: false });
//     }
//   };

//   return (
//     <div
//       onSubmit={(e) => e.preventDefault()}
//       className="relative bg-gray-200 w-full m-auto h-10.25 rounded-md flex items-center pl-4 transition-all duration-200 focus-within:bg-gray-100 focus-within:ring-2 focus-within:ring-emerald-600/30"
//     >
//       <input
//         type="text"
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         className="bg-transparent border-none focus:outline-none w-full h-full pr-20 text-sm text-gray-800 placeholder:text-gray-500"
//         placeholder="Search for products..."
//       />

//       {/* লেখা থাকলে দ্রুত ক্লিয়ার করার বাটন */}
//       {query && (
//         <button
//           type="button"
//           onClick={handleClear}
//           aria-label="Clear search"
//           className="mr-12 p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-300/60 active:scale-90 transition-all duration-150 cursor-pointer"
//         >
//           <LuX className="w-3.5 h-3.5" />
//         </button>
//       )}

//       {/* ইনঅ্যাক্টিভ সার্চ বাটন (শুধু ভিজ্যুয়াল ইন্ডিকেটর) */}
//       <button
//         type="button"
//         disabled
//         aria-disabled="true"
//         aria-label="Live search active"
//         // className="group absolute right-1 w-[45px] h-[36px] sm:w-[44px] sm:h-[36px] lg:w-[52px] lg:h-[36px] rounded-md flex items-center justify-center text-gray-400 opacity-60 cursor-not-allowed select-none"
//         className="absolute right-1 w-[40px] h-[36px] sm:w-[44px] sm:h-[36px] lg:w-[46px] lg:h-[36px] border border-gray-700/20 bg-emerald-500/10 rounded-md flex items-center justify-center text-gray-700"
//       >
//         <FaSearch className="text-xl" />
//       </button>
//     </div>
//   );
// };

// export default Search;




// "use client";

// import React, { Suspense, useEffect, useState } from "react";
// import { usePathname, useRouter, useSearchParams } from "next/navigation";
// import { FaSearch } from "react-icons/fa";
// import { LuX } from "react-icons/lu";

// const SearchContent = () => {
//   const router = useRouter();
//   const pathname = usePathname();
//   const searchParams = useSearchParams();

//   const urlQuery = searchParams.get("q") || "";
//   const [query, setQuery] = useState(urlQuery);
//   const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);

//   // ব্রাউজারের Back/Forward বা বাইরে থেকে ?q= বদলালে useEffect ছাড়াই ইনপুট সিঙ্ক রাখা
//   if (prevUrlQuery !== urlQuery) {
//     setPrevUrlQuery(urlQuery);
//     setQuery(urlQuery);
//   }

//   // টাইপ করার সাথে সাথে লাইভ সার্চ + খালি হলে অটো রিসেট
//   useEffect(() => {
//     const trimmed = query.trim();

//     // ইতিমধ্যে একই ?q= অবস্থায় থাকলে অপ্রয়োজনীয় রাউটিং এড়ানো
//     if (pathname === "/products" && trimmed === urlQuery.trim()) {
//       return;
//     }

//     const timer = setTimeout(() => {
//       if (trimmed) {
//         router.replace(`/products?q=${encodeURIComponent(trimmed)}`, {
//           scroll: false,
//         });
//       } else if (pathname === "/products" && urlQuery) {
//         // ইনপুট খালি হয়ে গেলে অটো রিসেট
//         router.replace("/products", { scroll: false });
//       }
//     }, 250);

//     return () => clearTimeout(timer);
//   }, [query, urlQuery, pathname, router]);

//   const handleClear = () => {
//     setQuery("");
//     if (pathname === "/products") {
//       router.replace("/products", { scroll: false });
//     }
//   };

//   return (
//     <div className="relative bg-gray-200 w-full m-auto h-10.25 rounded-md flex items-center pl-4 transition-all duration-200 focus-within:bg-gray-100 focus-within:ring-2 focus-within:ring-emerald-600/30">
//       <input
//         type="text"
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         className="bg-transparent border-none focus:outline-none w-full h-full pr-20 text-sm text-gray-800 placeholder:text-gray-500"
//         placeholder="Search for products..."
//       />

//       {/* লেখা থাকলে দ্রুত ক্লিয়ার করার বাটন */}
//       {query && (
//         <button
//           type="button"
//           onClick={handleClear}
//           aria-label="Clear search"
//           className="mr-12 p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-300/60 active:scale-90 transition-all duration-150 cursor-pointer"
//         >
//           <LuX className="w-3.5 h-3.5" />
//         </button>
//       )}

//       {/* ইনঅ্যাক্টিভ সার্চ বাটন (শুধু ভিজ্যুয়াল ইন্ডিকেটর) */}
//       <button
//         type="button"
//         disabled
//         aria-disabled="true"
//         aria-label="Live search active"
//         className="absolute right-1 w-[40px] h-[36px] sm:w-[44px] sm:h-[36px] lg:w-[46px] lg:h-[36px] border border-gray-700/20 bg-emerald-500/10 rounded-md flex items-center justify-center text-gray-700"
//       >
//         <FaSearch className="text-xl" />
//       </button>
//     </div>
//   );
// };

// const SearchFallback = () => (
//   <div className="relative bg-gray-200 w-full m-auto h-10.25 rounded-md flex items-center pl-4">
//     <span className="text-sm text-gray-500 select-none">
//       Search for products...
//     </span>
//     <div className="absolute right-1 w-[40px] h-[36px] sm:w-[44px] sm:h-[36px] lg:w-[46px] lg:h-[36px] border border-gray-700/20 bg-emerald-500/10 rounded-md flex items-center justify-center text-gray-700">
//       <FaSearch className="text-xl" />
//     </div>
//   </div>
// );

// const Search = () => {
//   return (
//     <Suspense fallback={<SearchFallback />}>
//       <SearchContent />
//     </Suspense>
//   );
// };

// export default Search;




// "use client";

// import React, { Suspense, useEffect, useState } from "react";
// import { usePathname, useRouter, useSearchParams } from "next/navigation";
// import { FaSearch } from "react-icons/fa";
// import { LuX } from "react-icons/lu";

// const SearchContent = () => {
//   const router = useRouter();
//   const pathname = usePathname();
//   const searchParams = useSearchParams();

//   const urlQuery = searchParams.get("q") || "";
//   const [query, setQuery] = useState(urlQuery);
//   const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);

//   // ব্রাউজারের Back/Forward বা বাইরে থেকে ?q= বদলালে useEffect ছাড়াই ইনপুট সিঙ্ক রাখা
//   if (prevUrlQuery !== urlQuery) {
//     setPrevUrlQuery(urlQuery);
//     setQuery(urlQuery);
//   }

//   // টাইপ করার সাথে সাথে সরাসরি রাউটিং আপডেট (কোনো টাইমার ছাড়াই)
//   useEffect(() => {
//     const trimmed = query.trim();

//     if (pathname === "/products" && trimmed === urlQuery.trim()) {
//       return;
//     }

//     if (trimmed) {
//       router.replace(`/products?q=${encodeURIComponent(trimmed)}`, {
//         scroll: false,
//       });
//     } else if (pathname === "/products" && urlQuery) {
//       router.replace("/products", { scroll: false });
//     }
//   }, [query, urlQuery, pathname, router]);

//   const handleClear = () => {
//     setQuery("");
//     if (pathname === "/products") {
//       router.replace("/products", { scroll: false });
//     }
//   };

//   return (
//     <div className="relative bg-gray-200 w-full m-auto h-10.25 rounded-md flex items-center pl-4 transition-all duration-200 focus-within:bg-gray-100 focus-within:ring-2 focus-within:ring-emerald-600/30">
//       <input
//         type="text"
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         className="bg-transparent border-none focus:outline-none w-full h-full pr-20 text-sm text-gray-800 placeholder:text-gray-500"
//         placeholder="Search for products..."
//       />

//       {/* লেখা থাকলে দ্রুত ক্লিয়ার করার বাটন */}
//       {query && (
//         <button
//           type="button"
//           onClick={handleClear}
//           aria-label="Clear search"
//           className="mr-12 p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-300/60 active:scale-90 transition-all duration-150 cursor-pointer"
//         >
//           <LuX className="w-3.5 h-3.5" />
//         </button>
//       )}

//       {/* ইনঅ্যাক্টিভ সার্চ বাটন (শুধু ভিজ্যুয়াল ইন্ডিকেটর) */}
//       <button
//         type="button"
//         disabled
//         aria-disabled="true"
//         aria-label="Live search active"
//         className="absolute right-1 w-[40px] h-[36px] sm:w-[44px] sm:h-[36px] lg:w-[46px] lg:h-[36px] border border-gray-700/20 bg-emerald-500/10 rounded-md flex items-center justify-center text-gray-700"
//       >
//         <FaSearch className="text-xl" />
//       </button>
//     </div>
//   );
// };

// const SearchFallback = () => (
//   <div className="relative bg-gray-200 w-full m-auto h-10.25 rounded-md flex items-center pl-4">
//     <span className="text-sm text-gray-500 select-none">
//       Search for products...
//     </span>
//     <div className="absolute right-1 w-[40px] h-[36px] sm:w-[44px] sm:h-[36px] lg:w-[46px] lg:h-[36px] border border-gray-700/20 bg-emerald-500/10 rounded-md flex items-center justify-center text-gray-700">
//       <FaSearch className="text-xl" />
//     </div>
//   </div>
// );

// const Search = () => {
//   return (
//     <Suspense fallback={<SearchFallback />}>
//       <SearchContent />
//     </Suspense>
//   );
// };

// export default Search;




"use client";

import React, { Suspense, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FaSearch } from "react-icons/fa";
import { LuX } from "react-icons/lu";

const SearchContent = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isProductsPage = pathname === "/products";
  const urlQuery = isProductsPage ? searchParams.get("q") || "" : "";

  const [query, setQuery] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);

  if (prevUrlQuery !== urlQuery) {
    setPrevUrlQuery(urlQuery);
    setQuery(urlQuery);
  }

  useEffect(() => {
    if (!isProductsPage) return;

    const trimmed = query.trim();
    const currentUrlTrimmed = urlQuery.trim();

    if (trimmed === currentUrlTrimmed) return;

    if (trimmed) {
      router.replace(`/products?q=${encodeURIComponent(trimmed)}`, {
        scroll: false,
      });
    } else {
      router.replace("/products", { scroll: false });
    }
  }, [query, urlQuery, isProductsPage, router]);

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();

    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else if (isProductsPage) {
      router.replace("/products", { scroll: false });
    } else {
      router.push("/products");
    }
  };

  const handleClear = () => {
    setQuery("");
    if (isProductsPage) {
      router.replace("/products", { scroll: false });
    }
  };

  return (
    <form
      onSubmit={handleSearchSubmit}
      className="relative bg-gray-200 w-full m-auto h-10.25 rounded-md flex items-center pl-4 transition-all duration-200 focus-within:bg-gray-100 focus-within:ring-2 focus-within:ring-emerald-600/30"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="bg-transparent border-none focus:outline-none w-full h-full pr-20 text-sm text-gray-800 placeholder:text-gray-500"
        placeholder="Search for products..."
      />

      {query && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="mr-12 p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-300/60 active:scale-90 transition-all duration-150 cursor-pointer"
        >
          <LuX className="w-3.5 h-3.5" />
        </button>
      )}

      <button
        type="submit"
        aria-label="Search products"
        className="absolute right-1 w-[40px] h-[36px] sm:w-[44px] sm:h-[36px] lg:w-[46px] lg:h-[36px] border border-gray-700/20 bg-emerald-500/10 hover:bg-emerald-500/20 rounded-md flex items-center justify-center text-gray-700 transition-colors cursor-pointer"
      >
        <FaSearch className="text-xl" />
      </button>
    </form>
  );
};

const SearchFallback = () => (
  <div className="relative bg-gray-200 w-full m-auto h-10.25 rounded-md flex items-center pl-4">
    <span className="text-sm text-gray-500 select-none">
      Search for products...
    </span>
    <div className="absolute right-1 w-[40px] h-[36px] sm:w-[44px] sm:h-[36px] lg:w-[46px] lg:h-[36px] border border-gray-700/20 bg-emerald-500/10 rounded-md flex items-center justify-center text-gray-700">
      <FaSearch className="text-xl" />
    </div>
  </div>
);

const Search = () => {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchContent />
    </Suspense>
  );
};

export default Search;