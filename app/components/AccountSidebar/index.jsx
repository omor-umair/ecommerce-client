// "use client";

// import React, { useRef, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { usePathname, useRouter } from "next/navigation";
// import {
//   LuUser,
//   LuMapPin,
//   LuHeart,
//   LuShoppingBag,
//   LuLogOut,
//   LuCamera,
// } from "react-icons/lu";

// const NAV_ITEMS = [
//   {
//     label: "My Profile",
//     href: "/my-account",
//     icon: LuUser,
//   },
//   {
//     label: "Address",
//     href: "/address",
//     icon: LuMapPin,
//   },
//   {
//     label: "My List",
//     href: "/wishlist",
//     icon: LuHeart,
//   },
//   {
//     label: "My Orders",
//     href: "/orders",
//     icon: LuShoppingBag,
//   },
// ];

// // এখানে প্রপসগুলো ঠিকভাবে ডিক্লেয়ার করা হয়েছে
// const AccountSidebar = ({ 
//   user = { 
//     name: "RINKU VERMA", 
//     email: "rinkuv37@gmail.com", 
//     avatar: "" 
//   }, 
//   onAvatarChange, 
//   onLogout 
// }) => {
//   const pathname = usePathname();
//   const router = useRouter();
//   const fileInputRef = useRef(null);
//   const [localAvatar, setLocalAvatar] = useState(user?.avatar || "");

//   const activeAvatar = user?.avatar || localAvatar;

//   const handleFileSelect = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const previewUrl = URL.createObjectURL(file);
//     setLocalAvatar(previewUrl);
//     onAvatarChange?.(previewUrl, file);
//   };

//   const handleLogoutClick = () => {
//     if (onLogout) {
//       onLogout();
//     } else {
//       router.push("/login");
//     }
//   };

//   return (
//     <aside className="w-full lg:w-68 shrink-0">
//       <div className="bg-white border border-gray-200/90 rounded-md overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
//         {/* ইউজার প্রোফাইল হেডার */}
//         <div className="p-5 flex flex-col items-center text-center border-b border-gray-100">
//           <div className="relative group w-20 h-20 mb-3">
//             <div className="w-20 h-20 rounded-full border border-gray-200 bg-[#f4f7f6] flex items-center justify-center overflow-hidden">
//               {activeAvatar ? (
//                 <Image
//                   src={activeAvatar}
//                   alt={user?.name || "User avatar"}
//                   fill
//                   sizes="80px"
//                   draggable={false}
//                   className="object-cover pointer-events-none"
//                 />
//               ) : (
//                 <span className="text-xl font-bold text-[#00a878] select-none">
//                   {(user?.name || "U").charAt(0).toUpperCase()}
//                 </span>
//               )}
//             </div>

//             <button
//               type="button"
//               onClick={() => fileInputRef.current?.click()}
//               aria-label="Change profile photo"
//               title="Change photo"
//               className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#00a878] hover:bg-[#009268] text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
//             >
//               <LuCamera className="w-3.5 h-3.5" />
//             </button>

//             <input
//               ref={fileInputRef}
//               type="file"
//               accept="image/*"
//               onChange={handleFileSelect}
//               className="hidden"
//             />
//           </div>

//           <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide truncate max-w-full">
//             {user?.name || "RINKU VERMA"}
//           </h2>
//           <p className="text-xs text-gray-500 truncate max-w-full mt-0.5">
//             {user?.email || "rinkuv37@gmail.com"}
//           </p>
//         </div>

//         {/* ডেস্কটপ ভার্টিকাল নেভিগেশন */}
//         <nav aria-label="Account navigation" className="hidden lg:block py-2 bg-[#f8f9fa]/70">
//           <ul className="space-y-0.5">
//             {NAV_ITEMS.map((item) => {
//               const Icon = item.icon;
//               const isActive = pathname === item.href;

//               return (
//                 <li key={item.href} className="relative">
//                   {isActive && (
//                     <span
//                       aria-hidden="true"
//                       className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-[#00a878]"
//                     />
//                   )}
//                   <Link
//                     href={item.href}
//                     aria-current={isActive ? "page" : undefined}
//                     className={`flex items-center gap-3 px-5 py-2.5 text-xs sm:text-sm transition-colors ${
//                       isActive
//                         ? "bg-emerald-50/70 text-[#00a878] font-semibold"
//                         : "text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 font-medium"
//                     }`}
//                   >
//                     <Icon
//                       className={`w-4 h-4 shrink-0 ${
//                         isActive ? "text-[#00a878]" : "text-gray-500"
//                       }`}
//                     />
//                     <span>{item.label}</span>
//                   </Link>
//                 </li>
//               );
//             })}

//             <li className="pt-1 mt-1 border-t border-gray-200/70">
//               <button
//                 type="button"
//                 onClick={handleLogoutClick}
//                 className="w-full flex items-center gap-3 px-5 py-2.5 text-xs sm:text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
//               >
//                 <LuLogOut className="w-4 h-4 shrink-0 text-gray-500" />
//                 <span>Logout</span>
//               </button>
//             </li>
//           </ul>
//         </nav>

//         {/* মোবাইল ও ট্যাবলেট হরাইজন্টাল নেভিগেশন */}
//         <nav
//           aria-label="Mobile account navigation"
//           className="lg:hidden flex items-center gap-2 p-2.5 overflow-x-auto bg-[#f8f9fa]"
//         >
//           {NAV_ITEMS.map((item) => {
//             const Icon = item.icon;
//             const isActive = pathname === item.href;

//             return (
//               <Link
//                 key={item.href}
//                 href={item.href}
//                 aria-current={isActive ? "page" : undefined}
//                 className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-colors shrink-0 ${
//                   isActive
//                     ? "bg-[#00a878] text-white font-semibold"
//                     : "bg-white text-gray-700 border border-gray-200 hover:border-[#00a878]"
//                 }`}
//               >
//                 <Icon className="w-3.5 h-3.5 shrink-0" />
//                 <span>{item.label}</span>
//               </Link>
//             );
//           })}

//           <button
//             type="button"
//             onClick={handleLogoutClick}
//             className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap bg-white text-red-600 border border-red-200 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
//           >
//             <LuLogOut className="w-3.5 h-3.5 shrink-0" />
//             <span>Logout</span>
//           </button>
//         </nav>
//       </div>
//     </aside>
//   );
// };

// export default AccountSidebar;












// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { usePathname, useRouter } from "next/navigation";
// import {
//   LuUser,
//   LuMapPin,
//   LuHeart,
//   LuShoppingBag,
//   LuLogOut,
//   LuCamera,
// } from "react-icons/lu";

// const NAV_ITEMS = [
//   {
//     label: "My Profile",
//     href: "/my-account",
//     icon: LuUser,
//   },
//   {
//     label: "Address",
//     href: "/my-account/address",
//     icon: LuMapPin,
//   },
//   {
//     label: "My List",
//     href: "/my-account/my-list",
//     icon: LuHeart,
//   },
//   {
//     label: "My Orders",
//     href: "/my-account/orders",
//     icon: LuShoppingBag,
//   },
// ];

// export default function AccountSidebar({
//   user = {
//     name: "RINKU VERMA",
//     email: "rinkuv37@gmail.com",
//     avatar: "",
//   },
//   onAvatarChange,
//   onLogout,
// }) {
//   const pathname = usePathname();
//   const router = useRouter();
//   const fileInputRef = useRef(null);
//   const objectUrlRef = useRef("");

//   const [localAvatar, setLocalAvatar] = useState(user?.avatar || "");

//   const activeAvatar = user?.avatar || localAvatar;

//   useEffect(() => {
//     return () => {
//       if (objectUrlRef.current) {
//         URL.revokeObjectURL(objectUrlRef.current);
//       }
//     };
//   }, []);

//   const handleFileSelect = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (objectUrlRef.current) {
//       URL.revokeObjectURL(objectUrlRef.current);
//     }

//     const previewUrl = URL.createObjectURL(file);
//     objectUrlRef.current = previewUrl;
//     setLocalAvatar(previewUrl);
//     onAvatarChange?.(previewUrl, file);
//   };

//   const handleLogoutClick = () => {
//     if (onLogout) {
//       onLogout();
//     } else {
//       router.push("/login");
//     }
//   };

//   const isNavItemActive = (href) => {
//     if (href === "/my-account") {
//       return pathname === "/my-account";
//     }
//     return pathname === href || pathname?.startsWith(`${href}/`);
//   };

//   return (
//     <aside className="w-full lg:w-[272px] shrink-0">
//       <div className="bg-white border border-gray-200/90 rounded-md overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
//         {/* ইউজার প্রোফাইল হেডার */}
//         <div className="p-5 flex flex-col items-center text-center border-b border-gray-100">
//           <div className="relative w-20 h-20 mb-3">
//             <div className="relative w-20 h-20 rounded-full border border-gray-200 bg-[#f4f7f6] flex items-center justify-center overflow-hidden">
//               {activeAvatar ? (
//                 <Image
//                   src={activeAvatar}
//                   alt={user?.name || "User avatar"}
//                   fill
//                   sizes="80px"
//                   draggable={false}
//                   onContextMenu={(e) => e.preventDefault()}
//                   className="object-cover pointer-events-none select-none"
//                 />
//               ) : (
//                 <span className="text-xl font-bold text-[#00a878] select-none">
//                   {(user?.name || "U").charAt(0).toUpperCase()}
//                 </span>
//               )}
//             </div>

//             <button
//               type="button"
//               onClick={() => fileInputRef.current?.click()}
//               aria-label="Change profile photo"
//               title="Change photo"
//               className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#00a878] hover:bg-[#009268] text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
//             >
//               <LuCamera className="w-3.5 h-3.5" />
//             </button>

//             <input
//               ref={fileInputRef}
//               type="file"
//               accept="image/*"
//               onChange={handleFileSelect}
//               className="hidden"
//             />
//           </div>

//           <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide truncate max-w-full">
//             {user?.name || "RINKU VERMA"}
//           </h2>
//           <p className="text-xs text-gray-500 truncate max-w-full mt-0.5">
//             {user?.email || "rinkuv37@gmail.com"}
//           </p>
//         </div>

//         {/* ডেস্কটপ ভার্টিকাল নেভিগেশন */}
//         <nav
//           aria-label="Account navigation"
//           className="hidden lg:block py-2 bg-[#f8f9fa]/70"
//         >
//           <ul className="space-y-0.5">
//             {NAV_ITEMS.map((item) => {
//               const Icon = item.icon;
//               const isActive = isNavItemActive(item.href);

//               return (
//                 <li key={item.href} className="relative">
//                   {isActive && (
//                     <span
//                       aria-hidden="true"
//                       className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-[#00a878]"
//                     />
//                   )}
//                   <Link
//                     href={item.href}
//                     aria-current={isActive ? "page" : undefined}
//                     className={`flex items-center gap-3 px-5 py-2.5 text-xs sm:text-sm transition-colors ${
//                       isActive
//                         ? "bg-emerald-50/70 text-[#00a878] font-semibold"
//                         : "text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 font-medium"
//                     }`}
//                   >
//                     <Icon
//                       className={`w-4 h-4 shrink-0 ${
//                         isActive ? "text-[#00a878]" : "text-gray-500"
//                       }`}
//                     />
//                     <span>{item.label}</span>
//                   </Link>
//                 </li>
//               );
//             })}

//             <li className="pt-1 mt-1 border-t border-gray-200/70">
//               <button
//                 type="button"
//                 onClick={handleLogoutClick}
//                 className="w-full flex items-center gap-3 px-5 py-2.5 text-xs sm:text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
//               >
//                 <LuLogOut className="w-4 h-4 shrink-0 text-gray-500" />
//                 <span>Logout</span>
//               </button>
//             </li>
//           </ul>
//         </nav>

//         {/* মোবাইল ও ট্যাবলেট হরাইজন্টাল নেভিগেশন */}
//         <nav
//           aria-label="Mobile account navigation"
//           className="lg:hidden flex items-center gap-2 p-2.5 overflow-x-auto bg-[#f8f9fa]"
//         >
//           {NAV_ITEMS.map((item) => {
//             const Icon = item.icon;
//             const isActive = isNavItemActive(item.href);

//             return (
//               <Link
//                 key={item.href}
//                 href={item.href}
//                 aria-current={isActive ? "page" : undefined}
//                 className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-colors shrink-0 ${
//                   isActive
//                     ? "bg-[#00a878] text-white font-semibold"
//                     : "bg-white text-gray-700 border border-gray-200 hover:border-[#00a878]"
//                 }`}
//               >
//                 <Icon className="w-3.5 h-3.5 shrink-0" />
//                 <span>{item.label}</span>
//               </Link>
//             );
//           })}

//           <button
//             type="button"
//             onClick={handleLogoutClick}
//             className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap bg-white text-red-600 border border-red-200 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
//           >
//             <LuLogOut className="w-3.5 h-3.5 shrink-0" />
//             <span>Logout</span>
//           </button>
//         </nav>
//       </div>
//     </aside>
//   );
// }






























// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { usePathname, useRouter } from "next/navigation";
// import {
//   LuUser,
//   LuMapPin,
//   LuHeart,
//   LuShoppingBag,
//   LuLogOut,
//   LuCamera,
// } from "react-icons/lu";

// /* ============================================================================
//  * Mock Database & API Adapter Layer
//  * ============================================================================ */
// const DEFAULT_DB_USER = {
//   id: "usr-101",
//   name: "Shara Wilson",
//   email: "sharawilson@gmail.com",
//   // ✅ এখানে একটি ডামি ইমেজ লিংক দেওয়া হলো (ডাটাবেস থেকে আসছে ধরে নিলাম)
//   avatar: "https://i.pravatar.cc/150?u=shara", 
// };

// async function fetchAccountProfileFromDb() {
//   await new Promise((resolve) => setTimeout(resolve, 120));
//   return { ...DEFAULT_DB_USER };
// }

// async function uploadAccountAvatarToDb(file) {
//   await new Promise((resolve) => setTimeout(resolve, 200));
//   return URL.createObjectURL(file);
// }

// const NAV_ITEMS = [
//   { label: "My Profile", href: "/my-account", icon: LuUser },
//   { label: "Address", href: "/my-account/address", icon: LuMapPin },
//   { label: "My List", href: "/my-account/my-list", icon: LuHeart },
//   { label: "My Orders", href: "/my-account/orders", icon: LuShoppingBag },
// ];

// export default function AccountSidebar({
//   user = null,
//   onAvatarChange,
//   onLogout,
// }) {
//   const pathname = usePathname();
//   const router = useRouter();
//   const fileInputRef = useRef(null);
//   const objectUrlRef = useRef("");

//   const [dbUser, setDbUser] = useState(user || DEFAULT_DB_USER);
//   const [isLoadingUser, setIsLoadingUser] = useState(!user);
//   const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

//   useEffect(() => {
//     if (user) {
//       setDbUser((prev) => ({ ...prev, ...user }));
//       setIsLoadingUser(false);
//       return;
//     }

//     let active = true;
//     (async () => {
//       const fetched = await fetchAccountProfileFromDb();
//       if (!active) return;
//       setDbUser(fetched);
//       setIsLoadingUser(false);
//     })();

//     return () => {
//       active = false;
//     };
//   }, [user]);

//   useEffect(() => {
//     return () => {
//       if (objectUrlRef.current) {
//         URL.revokeObjectURL(objectUrlRef.current);
//       }
//     };
//   }, []);

//   const displayUser = user ? { ...dbUser, ...user } : dbUser;
//   const activeAvatar = displayUser?.avatar || "";

//   const handleFileSelect = async (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (objectUrlRef.current) {
//       URL.revokeObjectURL(objectUrlRef.current);
//     }

//     const previewUrl = URL.createObjectURL(file);
//     objectUrlRef.current = previewUrl;
//     setDbUser((prev) => ({ ...prev, avatar: previewUrl }));
//     onAvatarChange?.(previewUrl, file);

//     setIsUploadingAvatar(true);
//     try {
//       const persistedUrl = await uploadAccountAvatarToDb(file);
//       if (persistedUrl) {
//         setDbUser((prev) => ({ ...prev, avatar: persistedUrl }));
//         onAvatarChange?.(persistedUrl, file);
//       }
//     } finally {
//       setIsUploadingAvatar(false);
//     }
//   };

//   const handleLogoutClick = () => {
//     if (onLogout) {
//       onLogout();
//     } else {
//       router.push("/login");
//     }
//   };

//   const isNavItemActive = (href) => {
//     if (href === "/my-account") {
//       return pathname === "/my-account";
//     }
//     return pathname === href || pathname?.startsWith(`${href}/`);
//   };

//   return (
//     // ✅ এখানে sticky এবং top-24 দেওয়া হয়েছে যাতে স্ক্রল করলেও এটি আটকে থাকে
//     <aside className="w-full lg:w-[272px] shrink-0 lg:sticky lg:top-24 h-fit">
//       <div className="bg-white border border-gray-200/90 rounded-md overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
//         {/* Profile Header */}
//         <div className="p-5 sm:p-6 flex flex-col items-center text-center border-b border-gray-100">
//           <div className="relative w-20 h-20 mb-3">
//             <div className="relative w-20 h-20 rounded-full border border-gray-200 bg-[#f4f7f6] flex items-center justify-center overflow-hidden">
//               {isLoadingUser ? (
//                 <div className="w-full h-full bg-gray-100 animate-pulse" />
//               ) : activeAvatar ? (
//                 <Image
//                   src={activeAvatar}
//                   alt={displayUser?.name || "User avatar"}
//                   fill
//                   sizes="80px"
//                   unoptimized={activeAvatar.startsWith("data:") || activeAvatar.startsWith("blob:")}
//                   draggable={false}
//                   onContextMenu={(e) => e.preventDefault()}
//                   className="object-cover pointer-events-none select-none"
//                 />
//               ) : (
//                 <span className="text-xl font-bold text-[#00a878] select-none">
//                   {(displayUser?.name || "U").charAt(0).toUpperCase()}
//                 </span>
//               )}
//             </div>

//             <button
//               type="button"
//               disabled={isUploadingAvatar}
//               onClick={() => fileInputRef.current?.click()}
//               aria-label="Change profile photo"
//               title="Change photo"
//               className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#00a878] hover:bg-[#009268] disabled:opacity-60 text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
//             >
//               <LuCamera className="w-3.5 h-3.5" />
//             </button>

//             <input
//               ref={fileInputRef}
//               type="file"
//               accept="image/*"
//               onChange={handleFileSelect}
//               className="hidden"
//             />
//           </div>

//           {isLoadingUser ? (
//             <div className="w-full space-y-2 flex flex-col items-center animate-pulse">
//               <div className="h-4 w-32 bg-gray-100 rounded" />
//               <div className="h-3 w-40 bg-gray-100 rounded" />
//             </div>
//           ) : (
//             <>
//               <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide truncate max-w-full">
//                 {displayUser?.name || "Shara Wilson"}
//               </h2>
//               <p className="text-xs text-gray-500 truncate max-w-full mt-0.5">
//                 {displayUser?.email || "sharawilson@gmail.com"}
//               </p>
//             </>
//           )}
//         </div>

//         {/* Desktop Vertical Navigation */}
//         <nav
//           aria-label="Account navigation"
//           className="hidden lg:block py-2 bg-[#f8f9fa]/70"
//         >
//           <ul className="space-y-0.5">
//             {NAV_ITEMS.map((item) => {
//               const Icon = item.icon;
//               const isActive = isNavItemActive(item.href);

//               return (
//                 <li key={item.href} className="relative">
//                   {isActive && (
//                     <span
//                       aria-hidden="true"
//                       className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-[#00a878]"
//                     />
//                   )}
//                   <Link
//                     href={item.href}
//                     aria-current={isActive ? "page" : undefined}
//                     className={`flex items-center gap-3 px-5 py-2.5 text-xs sm:text-sm transition-colors ${
//                       isActive
//                         ? "bg-emerald-50/70 text-[#00a878] font-semibold"
//                         : "text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 font-medium"
//                     }`}
//                   >
//                     <Icon
//                       className={`w-4 h-4 shrink-0 ${
//                         isActive ? "text-[#00a878]" : "text-gray-500"
//                       }`}
//                     />
//                     <span>{item.label}</span>
//                   </Link>
//                 </li>
//               );
//             })}

//             <li className="pt-1 mt-1 border-t border-gray-200/70">
//               <button
//                 type="button"
//                 onClick={handleLogoutClick}
//                 className="w-full flex items-center gap-3 px-5 py-2.5 text-xs sm:text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
//               >
//                 <LuLogOut className="w-4 h-4 shrink-0 text-gray-500" />
//                 <span>Logout</span>
//               </button>
//             </li>
//           </ul>
//         </nav>

//         {/* Responsive Centered Navigation (No Horizontal Scroll) */}
//         <nav
//           aria-label="Mobile account navigation"
//           className="lg:hidden flex flex-wrap items-center justify-center gap-2.5 p-3.5 sm:p-4 bg-[#f8f9fa]"
//         >
//           {NAV_ITEMS.map((item) => {
//             const Icon = item.icon;
//             const isActive = isNavItemActive(item.href);

//             return (
//               <Link
//                 key={item.href}
//                 href={item.href}
//                 aria-current={isActive ? "page" : undefined}
//                 className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors ${
//                   isActive
//                     ? "bg-[#00a878] text-white font-semibold shadow-2xs"
//                     : "bg-white text-gray-700 border border-gray-200 hover:border-[#00a878]"
//                 }`}
//               >
//                 <Icon className="w-4 h-4 shrink-0" />
//                 <span>{item.label}</span>
//               </Link>
//             );
//           })}

//           <button
//             type="button"
//             onClick={handleLogoutClick}
//             className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-medium bg-white text-red-600 border border-red-200 hover:bg-red-50 transition-colors cursor-pointer"
//           >
//             <LuLogOut className="w-4 h-4 shrink-0" />
//             <span>Logout</span>
//           </button>
//         </nav>
//       </div>
//     </aside>
//   );
// }











































"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LuUser,
  LuMapPin,
  LuHeart,
  LuShoppingBag,
  LuLogOut,
  LuCamera,
} from "react-icons/lu";

/* ============================================================================
 * Mock Database & API Adapter Layer
 * ============================================================================ */
const DEFAULT_DB_USER = {
  id: "usr-101",
  name: "Shara Wilson",
  email: "sharawilson@gmail.com",
  avatar: "https://i.pravatar.cc/150?u=shara", 
};

async function fetchAccountProfileFromDb() {
  await new Promise((resolve) => setTimeout(resolve, 120));
  return { ...DEFAULT_DB_USER };
}

async function uploadAccountAvatarToDb(file) {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return URL.createObjectURL(file);
}

const NAV_ITEMS = [
  { label: "My Profile", href: "/my-account", icon: LuUser },
  { label: "Address", href: "/my-account/address", icon: LuMapPin },
  { label: "My List", href: "/my-account/my-list", icon: LuHeart },
  { label: "My Orders", href: "/my-account/orders", icon: LuShoppingBag },
];

export default function AccountSidebar({
  user = null,
  onAvatarChange,
  onLogout,
}) {
  const pathname = usePathname();
  const router = useRouter();
  const fileInputRef = useRef(null);
  const objectUrlRef = useRef("");

  const [dbUser, setDbUser] = useState(user || DEFAULT_DB_USER);
  const [isLoadingUser, setIsLoadingUser] = useState(!user);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

  useEffect(() => {
    if (user) {
      setDbUser((prev) => ({ ...prev, ...user }));
      setIsLoadingUser(false);
      return;
    }

    let active = true;
    (async () => {
      const fetched = await fetchAccountProfileFromDb();
      if (!active) return;
      setDbUser(fetched);
      setIsLoadingUser(false);
    })();

    return () => {
      active = false;
    };
  }, [user]);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const displayUser = user ? { ...dbUser, ...user } : dbUser;
  const activeAvatar = displayUser?.avatar || "";

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }

    const previewUrl = URL.createObjectURL(file);
    objectUrlRef.current = previewUrl;
    setDbUser((prev) => ({ ...prev, avatar: previewUrl }));
    onAvatarChange?.(previewUrl, file);

    setIsUploadingAvatar(true);
    try {
      const persistedUrl = await uploadAccountAvatarToDb(file);
      if (persistedUrl) {
        setDbUser((prev) => ({ ...prev, avatar: persistedUrl }));
        onAvatarChange?.(persistedUrl, file);
      }
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const handleLogoutClick = () => {
    if (onLogout) {
      onLogout();
    } else {
      router.push("/login");
    }
  };

  const isNavItemActive = (href) => {
    if (href === "/my-account") {
      return pathname === "/my-account";
    }
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <aside className="w-full lg:w-[272px] shrink-0 lg:sticky lg:top-24 h-fit">
      <div className="bg-white border border-gray-200/90 rounded-md overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
        {/* Profile Header */}
        <div className="p-5 sm:p-6 flex flex-col items-center text-center border-b border-gray-100">
          <div className="relative w-20 h-20 mb-3">
            <div className="relative w-20 h-20 rounded-full border border-gray-200 bg-[#f4f7f6] flex items-center justify-center overflow-hidden">
              {isLoadingUser ? (
                <div className="w-full h-full bg-gray-100 animate-pulse" />
              ) : activeAvatar ? (
                <Image
                  src={activeAvatar}
                  alt={displayUser?.name || "User avatar"}
                  fill
                  sizes="80px"
                  unoptimized={activeAvatar.startsWith("data:") || activeAvatar.startsWith("blob:")}
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  className="object-cover pointer-events-none select-none"
                />
              ) : (
                <span className="text-xl font-bold text-[#00a878] select-none">
                  {(displayUser?.name || "U").charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={isUploadingAvatar}
              onClick={() => fileInputRef.current?.click()}
              aria-label="Change profile photo"
              title="Change photo"
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#00a878] hover:bg-[#009268] disabled:opacity-60 text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <LuCamera className="w-3.5 h-3.5" />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>

          {isLoadingUser ? (
            <div className="w-full space-y-2 flex flex-col items-center animate-pulse">
              <div className="h-4 w-32 bg-gray-100 rounded" />
              <div className="h-3 w-40 bg-gray-100 rounded" />
            </div>
          ) : (
            <>
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide truncate max-w-full">
                {displayUser?.name || "Shara Wilson"}
              </h2>
              <p className="text-xs text-gray-500 truncate max-w-full mt-0.5">
                {displayUser?.email || "sharawilson@gmail.com"}
              </p>
            </>
          )}
        </div>

        {/* Desktop Vertical Navigation */}
        <nav
          aria-label="Account navigation"
          className="hidden lg:block py-2 bg-[#f8f9fa]/70"
        >
          <ul className="space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = isNavItemActive(item.href);

              return (
                <li key={item.href} className="relative">
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-[#00a878]"
                    />
                  )}
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 px-5 py-2.5 text-xs sm:text-sm transition-colors ${
                      isActive
                        ? "bg-emerald-50/70 text-[#00a878] font-semibold"
                        : "text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 font-medium"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-[#00a878]" : "text-gray-500"
                      }`}
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}

            <li className="pt-1 mt-1 border-t border-gray-200/70">
              <button
                type="button"
                onClick={handleLogoutClick}
                className="w-full flex items-center gap-3 px-5 py-2.5 text-xs sm:text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
              >
                <LuLogOut className="w-4 h-4 shrink-0 text-gray-500" />
                <span>Logout</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* Responsive Centered Navigation (No Horizontal Scroll) */}
        <nav
          aria-label="Mobile account navigation"
          className="lg:hidden flex flex-wrap items-center justify-center gap-2.5 p-3.5 sm:p-4 bg-[#f8f9fa]"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = isNavItemActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#00a878] text-white font-semibold shadow-2xs"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-[#00a878]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={handleLogoutClick}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-medium bg-white text-red-600 border border-red-200 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <LuLogOut className="w-4 h-4 shrink-0" />
            <span>Logout</span>
          </button>
        </nav>
      </div>
    </aside>
  );
}