// "use client";

// import React, { useMemo, useState } from "react";
// import Link from "next/link";
// import { LuPackage, LuChevronDown, LuChevronUp } from "react-icons/lu";

// const INITIAL_ORDERS = [
//   {
//     id: "ORD-2026-1048",
//     date: "Dec 02, 2026",
//     status: "Delivered",
//     total: 4200,
//     items: [
//       {
//         name: "Wireless Noise-Cancelling Headphones",
//         qty: 1,
//         price: 4200,
//       },
//     ],
//   },
//   {
//     id: "ORD-2026-1032",
//     date: "Nov 21, 2026",
//     status: "Processing",
//     total: 2800,
//     items: [
//       {
//         name: "Minimalist Ergonomic Desk Lamp",
//         qty: 1,
//         price: 1850,
//       },
//       {
//         name: "Insulated Stainless Steel Travel Mug",
//         qty: 1,
//         price: 950,
//       },
//     ],
//   },
// ];

// const STATUS_BADGE = {
//   Delivered: "bg-emerald-50 text-[#00855e] border-emerald-200",
//   Processing: "bg-amber-50 text-amber-700 border-amber-200",
//   Cancelled: "bg-red-50 text-red-600 border-red-200",
// };

// export default function OrdersPage() {
//   const [filterStatus, setFilterStatus] = useState("All");
//   const [expandedOrderId, setExpandedOrderId] = useState(
//     INITIAL_ORDERS[0]?.id || ""
//   );

//   const filteredOrders = useMemo(() => {
//     if (filterStatus === "All") return INITIAL_ORDERS;
//     return INITIAL_ORDERS.filter((order) => order.status === filterStatus);
//   }, [filterStatus]);

//   const toggleExpand = (orderId) => {
//     setExpandedOrderId((prev) => (prev === orderId ? "" : orderId));
//   };

//   return (
//     <div className="w-full bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
//       {/* হেডার ও ফিল্টার বাটন */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-gray-100">
//         <div>
//           <h1 className="text-lg sm:text-xl font-bold text-gray-800">
//             My Orders
//           </h1>
//           <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
//             Track your recent orders and order details
//           </p>
//         </div>

//         <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
//           {["All", "Processing", "Delivered"].map((status) => {
//             const active = filterStatus === status;
//             return (
//               <button
//                 key={status}
//                 type="button"
//                 onClick={() => setFilterStatus(status)}
//                 className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
//                   active
//                     ? "bg-[#00a878] text-white"
//                     : "bg-[#f8f9fa] text-gray-600 border border-gray-200 hover:border-[#00a878]"
//                 }`}
//               >
//                 {status}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* অর্ডার লিস্ট */}
//       {filteredOrders.length === 0 ? (
//         <div className="border border-dashed border-gray-300 rounded-md py-12 px-4 text-center bg-gray-50/50">
//           <div className="w-11 h-11 rounded-full bg-emerald-50 text-[#00a878] flex items-center justify-center mx-auto mb-3">
//             <LuPackage className="w-5 h-5" />
//           </div>
//           <p className="text-sm font-semibold text-gray-700 mb-1">
//             No orders found
//           </p>
//           <p className="text-xs text-gray-500 mb-4">
//             There are no orders in this filter right now.
//           </p>
//           <Link
//             href="/shop"
//             className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#00a878] hover:bg-[#009268] text-white text-xs font-semibold transition-colors"
//           >
//             <span>Start Shopping</span>
//           </Link>
//         </div>
//       ) : (
//         <div className="space-y-4">
//           {filteredOrders.map((order) => {
//             const isExpanded = expandedOrderId === order.id;
//             const badgeStyle =
//               STATUS_BADGE[order.status] ||
//               "bg-gray-100 text-gray-700 border-gray-200";

//             return (
//               <div
//                 key={order.id}
//                 className="rounded-md border border-gray-200/90 bg-[#f8f9fa]/60 overflow-hidden"
//               >
//                 <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
//                   <div className="space-y-1">
//                     <div className="flex flex-wrap items-center gap-2.5">
//                       <span className="text-sm font-bold text-gray-800">
//                         #{order.id}
//                       </span>
//                       <span
//                         className={`text-[11px] font-semibold px-2.5 py-0.5 rounded border ${badgeStyle}`}
//                       >
//                         {order.status}
//                       </span>
//                     </div>
//                     <p className="text-xs text-gray-500">
//                       Placed on {order.date} · {order.items.length}{" "}
//                       {order.items.length > 1 ? "items" : "item"}
//                     </p>
//                   </div>

//                   <div className="flex items-center justify-between sm:justify-end gap-4">
//                     <div className="text-left sm:text-right">
//                       <span className="block text-[11px] text-gray-400">
//                         Total Amount
//                       </span>
//                       <span className="text-sm font-bold text-gray-900">
//                         ৳{order.total.toLocaleString()}
//                       </span>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => toggleExpand(order.id)}
//                       aria-expanded={isExpanded}
//                       className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs font-medium text-gray-700 transition-colors cursor-pointer"
//                     >
//                       <span>{isExpanded ? "Hide" : "Details"}</span>
//                       {isExpanded ? (
//                         <LuChevronUp className="w-3.5 h-3.5" />
//                       ) : (
//                         <LuChevronDown className="w-3.5 h-3.5" />
//                       )}
//                     </button>
//                   </div>
//                 </div>

//                 {isExpanded && (
//                   <div className="px-4 sm:px-5 py-3.5 border-t border-gray-100 bg-[#f8f9fa] space-y-2.5">
//                     {order.items.map((prod, idx) => (
//                       <div
//                         key={`${order.id}-${idx}`}
//                         className="flex items-center justify-between gap-2 text-xs sm:text-sm"
//                       >
//                         <div className="text-gray-700 min-w-0 truncate">
//                           <span className="font-medium">{prod.name}</span>
//                           <span className="text-gray-400 ml-1.5">
//                             × {prod.qty}
//                           </span>
//                         </div>
//                         <span className="font-semibold text-gray-800 shrink-0">
//                           ৳{(prod.price * prod.qty).toLocaleString()}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }




































// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import Pagination from "@/app/components/Pagination";
// import {
//   LuPackage,
//   LuPencil,
//   LuEye,
//   LuTrash2,
//   LuX,
//   LuCheck,
// } from "react-icons/lu";

// /* ============================================================================
//  * Mock Database & API Adapter Layer
//  * Replace these functions with real database / API calls when ready.
//  * ============================================================================ */
// const CUSTOMER_AVATAR_SVG =
//   "data:image/svg+xml;utf8," +
//   encodeURIComponent(
//     `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">
//       <rect width="80" height="80" rx="40" fill="#e6f7f1"/>
//       <circle cx="40" cy="31" r="14" fill="#00a878"/>
//       <path d="M15 68c3-12 13-19 25-19s22 7 25 19" fill="#00a878" opacity="0.85"/>
//     </svg>`,
//   );

// const MOCK_ORDERS_DB = {
//   orders: [
//     {
//       id: "ORD-2026-1048",
//       customer: {
//         name: "Shara Wilson",
//         email: "sharawilson@gmail.com",
//         avatar: CUSTOMER_AVATAR_SVG,
//       },
//       items: [
//         { name: "Wireless Noise-Cancelling Headphones", qty: 1, price: 249.0 },
//       ],
//       total: 249.0,
//       createdAt: "Dec 02, 2026 · 02:15 PM",
//       updatedAt: "Dec 04, 2026 · 10:30 AM",
//       status: "Delivered",
//       location: "Sydney, NSW, AU",
//     },
//     {
//       id: "ORD-2026-1032",
//       customer: {
//         name: "Shara Wilson",
//         email: "sharawilson@gmail.com",
//         avatar: CUSTOMER_AVATAR_SVG,
//       },
//       items: [
//         { name: "Minimalist Ergonomic Desk Lamp", qty: 1, price: 85.0 },
//         { name: "Insulated Stainless Steel Travel Mug", qty: 2, price: 28.0 },
//       ],
//       total: 141.0,
//       createdAt: "Nov 21, 2026 · 04:40 PM",
//       updatedAt: null,
//       status: "Processing",
//       location: "Melbourne, VIC, AU",
//     },
//     {
//       id: "ORD-2026-1019",
//       customer: {
//         name: "Shara Wilson",
//         email: "sharawilson@gmail.com",
//         avatar: CUSTOMER_AVATAR_SVG,
//       },
//       items: [
//         { name: "Mechanical Wireless Keyboard", qty: 1, price: 129.0 },
//         { name: "USB-C Multiport Hub", qty: 1, price: 49.0 },
//       ],
//       total: 178.0,
//       createdAt: "Nov 10, 2026 · 11:05 AM",
//       updatedAt: "Nov 11, 2026 · 09:20 AM",
//       status: "Delivered",
//       location: "Sydney, NSW, AU",
//     },
//     {
//       id: "ORD-2026-1008",
//       customer: {
//         name: "Shara Wilson",
//         email: "sharawilson@gmail.com",
//         avatar: CUSTOMER_AVATAR_SVG,
//       },
//       items: [{ name: "Smart Fitness Watch Strap", qty: 2, price: 35.0 }],
//       total: 70.0,
//       createdAt: "Oct 28, 2026 · 06:10 PM",
//       updatedAt: "Oct 29, 2026 · 01:00 PM",
//       status: "Cancelled",
//       location: "Brisbane, QLD, AU",
//     },
//     {
//       id: "ORD-2026-0994",
//       customer: {
//         name: "Shara Wilson",
//         email: "sharawilson@gmail.com",
//         avatar: CUSTOMER_AVATAR_SVG,
//       },
//       items: [{ name: "Portable Espresso Maker", qty: 1, price: 96.0 }],
//       total: 96.0,
//       createdAt: "Oct 14, 2026 · 08:50 AM",
//       updatedAt: null,
//       status: "Refunded",
//       location: "Sydney, NSW, AU",
//     },
//     {
//       id: "ORD-2026-0981",
//       customer: {
//         name: "Shara Wilson",
//         email: "sharawilson@gmail.com",
//         avatar: CUSTOMER_AVATAR_SVG,
//       },
//       items: [
//         { name: "Cotton Throw Blanket", qty: 1, price: 64.0 },
//         { name: "Ceramic Aroma Diffuser", qty: 1, price: 44.0 },
//       ],
//       total: 108.0,
//       createdAt: "Sep 30, 2026 · 03:25 PM",
//       updatedAt: "Oct 02, 2026 · 12:15 PM",
//       status: "Delivered",
//       location: "Perth, WA, AU",
//     },
//   ],
// };

// async function fetchOrdersFromDb() {
//   // Replace with: const res = await fetch('/api/user/orders'); return await res.json();
//   await new Promise((resolve) => setTimeout(resolve, 150));
//   return [...MOCK_ORDERS_DB.orders];
// }

// async function updateOrderStatusInDb(orderId, nextStatus) {
//   // Replace with: await fetch(`/api/user/orders/${orderId}`, { method: 'PATCH', body: JSON.stringify({ status: nextStatus }) });
//   await new Promise((resolve) => setTimeout(resolve, 150));
//   const nowLabel = "Dec 07, 2026 · Updated";
//   MOCK_ORDERS_DB.orders = MOCK_ORDERS_DB.orders.map((ord) =>
//     ord.id === orderId
//       ? { ...ord, status: nextStatus, updatedAt: nowLabel }
//       : ord,
//   );
//   return [...MOCK_ORDERS_DB.orders];
// }

// async function deleteOrderFromDb(orderId) {
//   // Replace with: await fetch(`/api/user/orders/${orderId}`, { method: 'DELETE' });
//   await new Promise((resolve) => setTimeout(resolve, 150));
//   MOCK_ORDERS_DB.orders = MOCK_ORDERS_DB.orders.filter(
//     (ord) => ord.id !== orderId,
//   );
//   return [...MOCK_ORDERS_DB.orders];
// }

// const STATUS_STYLE = {
//   Delivered: {
//     dot: "bg-emerald-500",
//     text: "text-emerald-700",
//   },
//   Processing: {
//     dot: "bg-amber-500",
//     text: "text-amber-700",
//   },
//   Cancelled: {
//     dot: "bg-red-500",
//     text: "text-red-600",
//   },
//   Refunded: {
//     dot: "bg-gray-500",
//     text: "text-gray-700",
//   },
// };

// export default function OrdersPage() {
//   const [orders, setOrders] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [filterStatus, setFilterStatus] = useState("All");

//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize] = useState(5);

//   const [activeOrder, setActiveOrder] = useState(null);
//   const [editingOrder, setEditingOrder] = useState(null);
//   const [editStatusValue, setEditStatusValue] = useState("Processing");
//   const [feedback, setFeedback] = useState("");

//   useEffect(() => {
//     let active = true;
//     (async () => {
//       const data = await fetchOrdersFromDb();
//       if (!active) return;
//       setOrders(data);
//       setIsLoading(false);
//     })();
//     return () => {
//       active = false;
//     };
//   }, []);

//   const filteredOrders = useMemo(() => {
//     if (filterStatus === "All") return orders;
//     return orders.filter((order) => order.status === filterStatus);
//   }, [orders, filterStatus]);

//   const paginatedOrders = useMemo(() => {
//     if (pageSize === "all") return filteredOrders;
//     const size = Math.max(Number(pageSize) || 5, 1);
//     const totalPages = Math.max(Math.ceil(filteredOrders.length / size), 1);
//     const safePage = Math.min(currentPage, totalPages);
//     const start = (safePage - 1) * size;
//     return filteredOrders.slice(start, start + size);
//   }, [filteredOrders, pageSize, currentPage]);

//   const openEditModal = (order) => {
//     setEditingOrder(order);
//     setEditStatusValue(order.status);
//   };

//   const handleSaveEdit = async (e) => {
//     e.preventDefault();
//     if (!editingOrder) return;
//     const updated = await updateOrderStatusInDb(
//       editingOrder.id,
//       editStatusValue,
//     );
//     setOrders(updated);
//     setEditingOrder(null);
//     setFeedback(`Order #${editingOrder.id} status updated to ${editStatusValue}.`);
//   };

//   const handleDeleteOrder = async (orderId) => {
//     const updated = await deleteOrderFromDb(orderId);
//     setOrders(updated);
//     setFeedback(`Order #${orderId} removed.`);
//   };

//   return (
//     <div className="w-full bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
//       {/* Header & Filter */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5 border-b border-gray-100">
//         <div>
//           <h1 className="text-lg sm:text-xl font-bold text-gray-800">
//             My Orders
//           </h1>
//           <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
//             Track your orders, items, dates, and status
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-1.5">
//           {["All", "Processing", "Delivered", "Cancelled", "Refunded"].map(
//             (status) => {
//               const active = filterStatus === status;
//               return (
//                 <button
//                   key={status}
//                   type="button"
//                   onClick={() => {
//                     setFilterStatus(status);
//                     setCurrentPage(1);
//                   }}
//                   className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
//                     active
//                       ? "bg-[#00a878] text-white"
//                       : "bg-[#f8f9fa] text-gray-600 border border-gray-200 hover:border-[#00a878]"
//                   }`}
//                 >
//                   {status}
//                 </button>
//               );
//             },
//           )}
//         </div>
//       </div>

//       {feedback && (
//         <div className="mb-4 flex items-center justify-between gap-2 rounded border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-800">
//           <div className="flex items-center gap-2">
//             <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
//             <span>{feedback}</span>
//           </div>
//           <button
//             type="button"
//             onClick={() => setFeedback("")}
//             aria-label="Dismiss notification"
//             className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
//           >
//             <LuX className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {isLoading ? (
//         <div className="space-y-3 animate-pulse">
//           <div className="h-16 bg-gray-100 rounded" />
//           <div className="h-16 bg-gray-100 rounded" />
//           <div className="h-16 bg-gray-100 rounded" />
//         </div>
//       ) : filteredOrders.length === 0 ? (
//         <div className="border border-dashed border-gray-300 rounded-md py-12 px-4 text-center bg-gray-50/50">
//           <div className="w-11 h-11 rounded-full bg-emerald-50 text-[#00a878] flex items-center justify-center mx-auto mb-3">
//             <LuPackage className="w-5 h-5" />
//           </div>
//           <p className="text-sm font-semibold text-gray-700 mb-1">
//             No orders found
//           </p>
//           <p className="text-xs text-gray-500 mb-4">
//             There are no orders matching this filter.
//           </p>
//           <Link
//             href="/shop"
//             className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#00a878] hover:bg-[#009268] text-white text-xs font-semibold transition-colors"
//           >
//             <span>Start Shopping</span>
//           </Link>
//         </div>
//       ) : (
//         <>
//           {/* Desktop Table with Fixed Scrollable Height */}
//           <div className="hidden md:block border border-gray-200/90 rounded-md overflow-hidden">
//             <div className="max-h-[460px] overflow-y-auto overflow-x-auto">
//               <table className="w-full text-left border-collapse">
//                 <thead className="sticky top-0 z-10 bg-[#f8f9fa] border-b border-gray-200 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
//                   <tr>
//                     <th className="py-3 px-4">Order ID</th>
//                     <th className="py-3 px-4">Customer</th>
//                     <th className="py-3 px-4">Items & Qty</th>
//                     <th className="py-3 px-4">Total Price</th>
//                     <th className="py-3 px-4">Dates</th>
//                     <th className="py-3 px-4">Status</th>
//                     <th className="py-3 px-4 text-right">Actions</th>
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y divide-gray-100 bg-white text-xs sm:text-sm">
//                   {paginatedOrders.map((order) => {
//                     const totalQty = order.items.reduce(
//                       (acc, it) => acc + (Number(it.qty) || 1),
//                       0,
//                     );
//                     const itemsSummary = order.items
//                       .map((it) => it.name)
//                       .join(", ");
//                     const st = STATUS_STYLE[order.status] || {
//                       dot: "bg-gray-400",
//                       text: "text-gray-700",
//                     };

//                     return (
//                       <tr
//                         key={order.id}
//                         className="hover:bg-gray-50/70 transition-colors align-middle"
//                       >
//                         <td className="py-3.5 px-4 font-semibold text-gray-700 whitespace-nowrap">
//                           #{order.id}
//                         </td>

//                         <td className="py-3.5 px-4">
//                           <div className="flex items-center gap-3 min-w-[200px]">
//                             <div className="relative w-9 h-9 rounded-full overflow-hidden border border-gray-200 shrink-0 bg-emerald-50">
//                               <Image
//                                 src={order.customer.avatar}
//                                 alt={order.customer.name}
//                                 fill
//                                 sizes="36px"
//                                 unoptimized
//                                 className="object-cover"
//                               />
//                             </div>
//                             <div className="min-w-0">
//                               <p className="text-xs sm:text-sm font-semibold text-gray-800 truncate">
//                                 {order.customer.name}
//                               </p>
//                               <p className="text-xs text-gray-500 truncate">
//                                 {order.customer.email}
//                               </p>
//                             </div>
//                           </div>
//                         </td>

//                         <td className="py-3.5 px-4 max-w-[240px]">
//                           <p
//                             title={itemsSummary}
//                             className="text-xs sm:text-sm font-medium text-gray-800 truncate"
//                           >
//                             {itemsSummary}
//                           </p>
//                           <p className="text-xs text-gray-500 mt-0.5">
//                             Qty: {totalQty}
//                           </p>
//                         </td>

//                         <td className="py-3.5 px-4 font-semibold text-gray-800 whitespace-nowrap">
//                           ${Number(order.total || 0).toFixed(2)}
//                         </td>

//                         <td className="py-3.5 px-4 whitespace-nowrap">
//                           <p className="text-xs font-medium text-gray-700">
//                             Created: {order.createdAt || "-"}
//                           </p>
//                           <p className="text-[11px] text-gray-500 mt-0.5">
//                             Modified: {order.updatedAt || "-"}
//                           </p>
//                         </td>

//                         <td className="py-3.5 px-4 whitespace-nowrap">
//                           <span
//                             className={`inline-flex items-center gap-1.5 text-xs font-semibold ${st.text}`}
//                           >
//                             <span
//                               className={`w-1.5 h-1.5 rounded-full ${st.dot}`}
//                             />
//                             <span>{order.status}</span>
//                           </span>
//                         </td>

//                         <td className="py-3.5 px-4 text-right whitespace-nowrap">
//                           <div className="inline-flex items-center justify-end gap-1">
//                             <button
//                               type="button"
//                               onClick={() => openEditModal(order)}
//                               aria-label={`Edit order ${order.id}`}
//                               title="Edit status"
//                               className="p-1.5 rounded text-gray-500 hover:text-[#00a878] hover:bg-emerald-50 transition-colors cursor-pointer"
//                             >
//                               <LuPencil className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() => setActiveOrder(order)}
//                               aria-label={`View order ${order.id}`}
//                               title="View details"
//                               className="p-1.5 rounded text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
//                             >
//                               <LuEye className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() => handleDeleteOrder(order.id)}
//                               aria-label={`Delete order ${order.id}`}
//                               title="Delete order"
//                               className="p-1.5 rounded text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
//                             >
//                               <LuTrash2 className="w-4 h-4" />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* Mobile / Tablet Responsive Cards with Fixed Scrollable Height */}
//           <div className="md:hidden max-h-[460px] overflow-y-auto space-y-3 pr-0.5">
//             {paginatedOrders.map((order) => {
//               const totalQty = order.items.reduce(
//                 (acc, it) => acc + (Number(it.qty) || 1),
//                 0,
//               );
//               const itemsSummary = order.items.map((it) => it.name).join(", ");
//               const st = STATUS_STYLE[order.status] || {
//                 dot: "bg-gray-400",
//                 text: "text-gray-700",
//               };

//               return (
//                 <div
//                   key={order.id}
//                   className="rounded-md border border-gray-200/90 bg-white p-4 space-y-3"
//                 >
//                   <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-gray-100">
//                     <span className="text-xs font-bold text-gray-800">
//                       #{order.id}
//                     </span>
//                     <span
//                       className={`inline-flex items-center gap-1.5 text-xs font-semibold ${st.text}`}
//                     >
//                       <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
//                       <span>{order.status}</span>
//                     </span>
//                   </div>

//                   <div className="flex items-center gap-3">
//                     <div className="relative w-9 h-9 rounded-full overflow-hidden border border-gray-200 shrink-0 bg-emerald-50">
//                       <Image
//                         src={order.customer.avatar}
//                         alt={order.customer.name}
//                         fill
//                         sizes="36px"
//                         unoptimized
//                         className="object-cover"
//                       />
//                     </div>
//                     <div className="min-w-0">
//                       <p className="text-xs font-semibold text-gray-800 truncate">
//                         {order.customer.name}
//                       </p>
//                       <p className="text-[11px] text-gray-500 truncate">
//                         {order.customer.email}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex items-start justify-between gap-3 text-xs">
//                     <div className="min-w-0">
//                       <p className="font-medium text-gray-800 truncate">
//                         {itemsSummary}
//                       </p>
//                       <p className="text-gray-500 mt-0.5">Qty: {totalQty}</p>
//                     </div>
//                     <span className="font-bold text-gray-900 shrink-0">
//                       ${Number(order.total || 0).toFixed(2)}
//                     </span>
//                   </div>

//                   <div className="text-[11px] text-gray-500 space-y-0.5 pt-1 border-t border-gray-50">
//                     <p>Created: {order.createdAt || "-"}</p>
//                     <p>Modified: {order.updatedAt || "-"}</p>
//                   </div>

//                   <div className="pt-2 border-t border-gray-100 flex items-center justify-end gap-1.5">
//                     <button
//                       type="button"
//                       onClick={() => openEditModal(order)}
//                       className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-gray-200 text-xs font-medium text-gray-700 hover:border-[#00a878] hover:text-[#00a878] cursor-pointer"
//                     >
//                       <LuPencil className="w-3.5 h-3.5" />
//                       <span>Edit</span>
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => setActiveOrder(order)}
//                       className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-gray-200 text-xs font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
//                     >
//                       <LuEye className="w-3.5 h-3.5" />
//                       <span>View</span>
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleDeleteOrder(order.id)}
//                       className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
//                     >
//                       <LuTrash2 className="w-3.5 h-3.5" />
//                       <span>Delete</span>
//                     </button>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Pagination Component */}
//           <Pagination
//             totalItems={filteredOrders.length}
//             pageSize={pageSize}
//             currentPage={currentPage}
//             onPageChange={setCurrentPage}
//             onPageSizeChange={setPageSize}
//           />
//         </>
//       )}

//       {/* View Order Modal */}
//       {activeOrder && (
//         <div
//           role="dialog"
//           aria-modal="true"
//           className="fixed inset-0 z-50 flex items-center justify-center p-4"
//         >
//           <div
//             onClick={() => setActiveOrder(null)}
//             className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px]"
//           />
//           <div className="relative z-10 w-full max-w-md bg-white border border-gray-200 rounded-md p-5 sm:p-6 shadow-xl space-y-4">
//             <div className="flex items-center justify-between pb-3 border-b border-gray-100">
//               <h2 className="text-base font-bold text-gray-800">
//                 Order #{activeOrder.id}
//               </h2>
//               <button
//                 type="button"
//                 onClick={() => setActiveOrder(null)}
//                 className="p-1 text-gray-400 hover:text-gray-700 rounded cursor-pointer"
//               >
//                 <LuX className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="space-y-1 text-xs text-gray-600">
//               <p>
//                 <strong className="text-gray-800">Customer:</strong>{" "}
//                 {activeOrder.customer.name} ({activeOrder.customer.email})
//               </p>
//               <p>
//                 <strong className="text-gray-800">Location:</strong>{" "}
//                 {activeOrder.location || "-"}
//               </p>
//               <p>
//                 <strong className="text-gray-800">Status:</strong>{" "}
//                 {activeOrder.status}
//               </p>
//               <p>
//                 <strong className="text-gray-800">Created:</strong>{" "}
//                 {activeOrder.createdAt || "-"}
//               </p>
//               <p>
//                 <strong className="text-gray-800">Modified:</strong>{" "}
//                 {activeOrder.updatedAt || "-"}
//               </p>
//             </div>

//             <div className="border-t border-gray-100 pt-3 space-y-2">
//               {activeOrder.items.map((item, i) => (
//                 <div
//                   key={`${activeOrder.id}-item-${i}`}
//                   className="flex items-center justify-between text-xs sm:text-sm"
//                 >
//                   <div>
//                     <p className="font-medium text-gray-800">{item.name}</p>
//                     <p className="text-xs text-gray-500">Qty: {item.qty}</p>
//                   </div>
//                   <span className="font-semibold text-gray-800">
//                     ${(item.price * item.qty).toFixed(2)}
//                   </span>
//                 </div>
//               ))}
//             </div>

//             <div className="pt-3 border-t border-gray-200 flex items-center justify-between text-sm font-bold text-gray-900">
//               <span>Total</span>
//               <span className="text-[#00a878]">
//                 ${Number(activeOrder.total || 0).toFixed(2)}
//               </span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit Order Status Modal */}
//       {editingOrder && (
//         <div
//           role="dialog"
//           aria-modal="true"
//           className="fixed inset-0 z-50 flex items-center justify-center p-4"
//         >
//           <div
//             onClick={() => setEditingOrder(null)}
//             className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px]"
//           />
//           <form
//             onSubmit={handleSaveEdit}
//             className="relative z-10 w-full max-w-sm bg-white border border-gray-200 rounded-md p-5 sm:p-6 shadow-xl space-y-4"
//           >
//             <div className="flex items-center justify-between pb-3 border-b border-gray-100">
//               <h2 className="text-base font-bold text-gray-800">
//                 Edit #{editingOrder.id}
//               </h2>
//               <button
//                 type="button"
//                 onClick={() => setEditingOrder(null)}
//                 className="p-1 text-gray-400 hover:text-gray-700 rounded cursor-pointer"
//               >
//                 <LuX className="w-5 h-5" />
//               </button>
//             </div>

//             <div>
//               <label
//                 htmlFor="orderStatusSelect"
//                 className="block text-xs font-medium text-gray-600 mb-1.5"
//               >
//                 Order Status
//               </label>
//               <select
//                 id="orderStatusSelect"
//                 value={editStatusValue}
//                 onChange={(e) => setEditStatusValue(e.target.value)}
//                 className="w-full h-10 px-3 text-sm text-gray-800 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878]"
//               >
//                 <option value="Processing">Processing</option>
//                 <option value="Delivered">Delivered</option>
//                 <option value="Cancelled">Cancelled</option>
//                 <option value="Refunded">Refunded</option>
//               </select>
//             </div>

//             <div className="flex items-center justify-end gap-2 pt-2">
//               <button
//                 type="button"
//                 onClick={() => setEditingOrder(null)}
//                 className="px-3.5 py-2 rounded border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 cursor-pointer"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="px-4 py-2 rounded bg-[#00a878] hover:bg-[#009268] text-xs font-semibold text-white cursor-pointer"
//               >
//                 Save Changes
//               </button>
//             </div>
//           </form>
//         </div>
//       )}
//     </div>
//   );
// }



























































// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import PaginationBar from "@/app/components/pagination/PaginationBar";
// import {
//   LuPackage,
//   LuPencil,
//   LuEye,
//   LuTrash2,
//   LuX,
//   LuCheck,
//   LuSearch,
//   LuFilter,
//   LuSettings2,
//   LuChevronDown,
// } from "react-icons/lu";

// /* ============================================================================
//  * Mock Database & API Adapter Layer
//  * ============================================================================ */
// const CUSTOMER_AVATAR_SVG =
//   "data:image/svg+xml;utf8," +
//   encodeURIComponent(
//     `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">
//       <rect width="80" height="80" rx="40" fill="#e6f7f1"/>
//       <circle cx="40" cy="31" r="14" fill="#00a878"/>
//       <path d="M15 68c3-12 13-19 25-19s22 7 25 19" fill="#00a878" opacity="0.85"/>
//     </svg>`,
//   );

// // ৫০টি ডামি ডাটা জেনারেট করার জন্য হেল্পার
// const generateOrders = () => {
//   const statuses = ["Delivered", "Processing", "Cancelled", "Refunded"];
//   const products = [
//     "Wireless Headphones", "Ergonomic Desk Lamp", "Travel Mug", 
//     "Mechanical Keyboard", "USB-C Hub", "Fitness Watch Strap",
//     "Espresso Maker", "Cotton Blanket", "Aroma Diffuser", "Desk Organizer",
//     "Noise-Cancelling Earbuds", "Minimalist Backpack", "Water Bottle", "Phone Stand"
//   ];
//   const names = ["Shara Wilson", "John Doe", "Jane Smith", "Robert Brown", "Emily Davis", "Michael Wilson", "Sarah Johnson", "David Lee", "Laura White", "James Taylor"];
//   const orders = [];

//   // ২০২৩ এবং ২০২৪ সালের র‍্যান্ডম তারিখ জেনারেট
//   const getRandomDate = () => {
//     const year = Math.random() > 0.5 ? 2023 : 2024;
//     const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
//     const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
//     const hour = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
//     const minute = String(Math.floor(Math.random() * 60)).padStart(2, '0');
//     const ampm = Math.random() > 0.5 ? "AM" : "PM";
//     return `${day}/${month}/${year} · ${hour}:${minute} ${ampm}`;
//   };

//   for (let i = 1; i <= 50; i++) {
//     const numItems = Math.floor(Math.random() * 3) + 1;
//     const items = [];
//     let total = 0;
    
//     for (let j = 0; j < numItems; j++) {
//       const price = Math.floor(Math.random() * 200) + 20;
//       const qty = Math.floor(Math.random() * 3) + 1;
//       items.push({
//         name: products[Math.floor(Math.random() * products.length)],
//         qty,
//         price,
//       });
//       total += price * qty;
//     }

//     const createdAt = getRandomDate();
//     const updatedAt = Math.random() > 0.3 ? getRandomDate() : null;

//     // আইডি জেনারেট (কিছু ৬ অক্ষরের, কিছু বড়)
//     const idLength = Math.random() > 0.7 ? 8 : 6;
//     let idNum = String(i).padStart(idLength, '0');
//     const id = `ORD-${idNum}`;

//     orders.push({
//       id,
//       customer: {
//         name: names[Math.floor(Math.random() * names.length)],
//         email: `${names[Math.floor(Math.random() * names.length)].split(" ")[0].toLowerCase()}@example.com`,
//         avatar: CUSTOMER_AVATAR_SVG,
//       },
//       items,
//       total: Number(total.toFixed(2)),
//       createdAt,
//       updatedAt,
//       status: statuses[Math.floor(Math.random() * statuses.length)],
//       location: "Sydney, NSW, AU",
//     });
//   }
//   return orders;
// };

// const MOCK_ORDERS_DB = {
//   orders: generateOrders(),
// };

// async function fetchOrdersFromDb() {
//   await new Promise((resolve) => setTimeout(resolve, 150));
//   return [...MOCK_ORDERS_DB.orders];
// }

// async function updateOrderStatusInDb(orderId, nextStatus) {
//   await new Promise((resolve) => setTimeout(resolve, 150));
//   const nowLabel = "07/12/2024 · Updated";
//   MOCK_ORDERS_DB.orders = MOCK_ORDERS_DB.orders.map((ord) =>
//     ord.id === orderId
//       ? { ...ord, status: nextStatus, updatedAt: nowLabel }
//       : ord,
//   );
//   return [...MOCK_ORDERS_DB.orders];
// }

// async function deleteOrderFromDb(orderId) {
//   await new Promise((resolve) => setTimeout(resolve, 150));
//   MOCK_ORDERS_DB.orders = MOCK_ORDERS_DB.orders.filter(
//     (ord) => ord.id !== orderId,
//   );
//   return [...MOCK_ORDERS_DB.orders];
// }

// const STATUS_STYLE = {
//   Delivered: { dot: "bg-emerald-500", text: "text-emerald-700" },
//   Processing: { dot: "bg-amber-500", text: "text-amber-700" },
//   Cancelled: { dot: "bg-red-500", text: "text-red-600" },
//   Refunded: { dot: "bg-gray-500", text: "text-gray-700" },
// };

// export default function OrdersPage() {
//   const [orders, setOrders] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [feedback, setFeedback] = useState("");

//   // Search & Filter States
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filterStatus, setFilterStatus] = useState("All");
//   const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  
//   // ✅ Price & Date Filter States
//   const [minPrice, setMinPrice] = useState("");
//   const [maxPrice, setMaxPrice] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);

//   // ✅ Column Toggle State (Order ID ডিফল্টভাবে false)
//   const [visibleColumns, setVisibleColumns] = useState({
//     orderId: false, 
//     customer: true,
//     items: true,
//     total: true,
//     dates: true,
//     status: true,
//   });
//   const [showColumnMenu, setShowColumnMenu] = useState(false);

//   // Pagination State
//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize] = useState(10);

//   // Modals State
//   const [activeOrder, setActiveOrder] = useState(null);
//   const [editingOrder, setEditingOrder] = useState(null);
//   const [editStatusValue, setEditStatusValue] = useState("Processing");

//   useEffect(() => {
//     let active = true;
//     (async () => {
//       const data = await fetchOrdersFromDb();
//       if (!active) return;
//       setOrders(data);
//       setIsLoading(false);
//     })();
//     return () => {
//       active = false;
//     };
//   }, []);

//   // ✅ Filtering, Searching & Price/Date Logic
//   const filteredOrders = useMemo(() => {
//     let result = orders;

//     // Status Filter
//     if (filterStatus !== "All") {
//       result = result.filter((order) => order.status === filterStatus);
//     }

//     // Search Filter
//     if (searchQuery.trim()) {
//       const q = searchQuery.toLowerCase();
//       result = result.filter(
//         (order) =>
//           order.id.toLowerCase().includes(q) ||
//           order.customer.name.toLowerCase().includes(q) ||
//           order.customer.email.toLowerCase().includes(q),
//       );
//     }

//     // Price Filter
//     if (minPrice !== "" || maxPrice !== "") {
//       const min = minPrice !== "" ? parseFloat(minPrice) : 0;
//       const max = maxPrice !== "" ? parseFloat(maxPrice) : Infinity;
//       result = result.filter((order) => order.total >= min && order.total <= max);
//     }

//     // Date Filter (DD/MM/YYYY ফরম্যাট থেকে তুলনা)
//     if (startDate || endDate) {
//       const parseDate = (dateStr) => {
//         if (!dateStr) return null;
//         const parts = dateStr.split(" · ")[0].split("/");
//         if (parts.length === 3) {
//           return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`).getTime();
//         }
//         return null;
//       };

//       const start = startDate ? new Date(startDate).getTime() : 0;
//       const end = endDate ? new Date(endDate).getTime() : Infinity;

//       result = result.filter((order) => {
//         const orderTime = parseDate(order.createdAt);
//         return orderTime && orderTime >= start && orderTime <= end;
//       });
//     }

//     return result;
//   }, [orders, filterStatus, searchQuery, minPrice, maxPrice, startDate, endDate]);

//   const totalPages = Math.ceil(filteredOrders.length / pageSize) || 1;
//   const paginatedOrders = useMemo(() => {
//     const start = (currentPage - 1) * pageSize;
//     return filteredOrders.slice(start, start + pageSize);
//   }, [filteredOrders, currentPage, pageSize]);

//   // Handlers
//   const toggleColumn = (col) => {
//     setVisibleColumns((prev) => ({ ...prev, [col]: !prev[col] }));
//   };

//   const handlePageSizeChange = (size) => {
//     setPageSize(size);
//     setCurrentPage(1);
//   };

//   const openEditModal = (order) => {
//     setEditingOrder(order);
//     setEditStatusValue(order.status);
//   };

//   const handleSaveEdit = async (e) => {
//     e.preventDefault();
//     if (!editingOrder) return;
//     const updated = await updateOrderStatusInDb(
//       editingOrder.id,
//       editStatusValue,
//     );
//     setOrders(updated);
//     setEditingOrder(null);
//     setFeedback(
//       `Order #${editingOrder.id} status updated to ${editStatusValue}.`,
//     );
//   };

//   const handleDeleteOrder = async (orderId) => {
//     const updated = await deleteOrderFromDb(orderId);
//     setOrders(updated);
//     setFeedback(`Order #${orderId} removed.`);
//   };

//   // ✅ আইডি ট্রাংকেট ফাংশন (৬ অক্ষরের বেশি হলে ... দেখাবে)
//   const truncateId = (id) => {
//     if (!id) return "-";
//     if (id.length > 6) {
//       return id.substring(0, 6) + "...";
//     }
//     return id;
//   };

//   return (
//     <div className="w-full bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)] min-h-[700px]">
//       {/* Header */}
//       <div className="pb-5 mb-5 border-b border-gray-100">
//         <h1 className="text-lg sm:text-xl font-bold text-gray-800">
//           My Orders
//         </h1>
//         <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
//           Track your orders, items, dates, and status
//         </p>
//       </div>

//       {/* Toolbar: Left Filter & Right Search/Columns */}
//       <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4">
//         {/* Left side: Status Filter */}
//         <div className="relative flex items-center gap-2">
//           <button
//             onClick={() => setShowFilterDropdown(!showFilterDropdown)}
//             className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
//           >
//             <LuFilter className="w-4 h-4 text-gray-500" />
//             <span>
//               {filterStatus === "All" ? "Filter by Status" : filterStatus}
//             </span>
//             <LuChevronDown className="w-4 h-4 text-gray-400" />
//           </button>
//           {showFilterDropdown && (
//             <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50 py-1">
//               {[
//                 "All",
//                 "Processing",
//                 "Delivered",
//                 "Cancelled",
//                 "Refunded",
//               ].map((status) => (
//                 <button
//                   key={status}
//                   onClick={() => {
//                     setFilterStatus(status);
//                     setShowFilterDropdown(false);
//                     setCurrentPage(1);
//                   }}
//                   className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
//                     filterStatus === status
//                       ? "text-[#00a878] font-semibold bg-[#00a878]/5"
//                       : "text-gray-700"
//                   }`}
//                 >
//                   {status}
//                 </button>
//               ))}
//             </div>
//           )}
          
//           {/* ✅ Advanced Filter Toggle Button */}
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
//           {/* Search Box */}
//           <div className="relative w-full sm:w-64">
//             <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search orders..."
//               value={searchQuery}
//               onChange={(e) => {
//                 setSearchQuery(e.target.value);
//                 setCurrentPage(1);
//               }}
//               className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878] focus:ring-1 focus:ring-[#00a878] transition-all"
//             />
//           </div>

//           {/* Column Toggle Dropdown */}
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
//                   <label
//                     key={col}
//                     className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 cursor-pointer text-sm text-gray-700"
//                   >
//                     <input
//                       type="checkbox"
//                       checked={visibleColumns[col]}
//                       onChange={() => toggleColumn(col)}
//                       className="rounded text-[#00a878] focus:ring-[#00a878]"
//                     />
//                     <span className="capitalize">
//                       {col === "orderId" ? "Order ID" : col}
//                     </span>
//                   </label>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* ✅ Advanced Filter Panel (Price & Date) */}
//       {showAdvancedFilter && (
//         <div className="mb-4 p-4 bg-gray-50/80 border border-gray-200 rounded-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           <div>
//             <label className="block text-xs font-medium text-gray-600 mb-1.5">Min Price</label>
//             <input
//               type="number"
//               placeholder="0"
//               value={minPrice}
//               onChange={(e) => { setMinPrice(e.target.value); setCurrentPage(1); }}
//               className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878]"
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-medium text-gray-600 mb-1.5">Max Price</label>
//             <input
//               type="number"
//               placeholder="1000"
//               value={maxPrice}
//               onChange={(e) => { setMaxPrice(e.target.value); setCurrentPage(1); }}
//               className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878]"
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-medium text-gray-600 mb-1.5">Start Date</label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => { setStartDate(e.target.value); setCurrentPage(1); }}
//               className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878]"
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-medium text-gray-600 mb-1.5">End Date</label>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => { setEndDate(e.target.value); setCurrentPage(1); }}
//               className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#00a878]"
//             />
//           </div>
//         </div>
//       )}

//       {feedback && (
//         <div className="mb-4 flex items-center justify-between gap-2 rounded border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-800">
//           <div className="flex items-center gap-2">
//             <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
//             <span>{feedback}</span>
//           </div>
//           <button
//             type="button"
//             onClick={() => setFeedback("")}
//             aria-label="Dismiss notification"
//             className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
//           >
//             <LuX className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {isLoading ? (
//         <div className="space-y-3 animate-pulse">
//           <div className="h-16 bg-gray-100 rounded" />
//           <div className="h-16 bg-gray-100 rounded" />
//           <div className="h-16 bg-gray-100 rounded" />
//         </div>
//       ) : filteredOrders.length === 0 ? (
//         <div className="border border-dashed border-gray-300 rounded-md py-12 px-4 text-center bg-gray-50/50">
//           <div className="w-11 h-11 rounded-full bg-emerald-50 text-[#00a878] flex items-center justify-center mx-auto mb-3">
//             <LuPackage className="w-5 h-5" />
//           </div>
//           <p className="text-sm font-semibold text-gray-700 mb-1">
//             No orders found
//           </p>
//           <p className="text-xs text-gray-500 mb-4">
//             Try adjusting your search or filter.
//           </p>
//         </div>
//       ) : (
//         <>
//           {/* Desktop Table */}
//           <div className="hidden md:block border border-gray-200/90 rounded-md overflow-hidden">
//             <div className="max-h-[600px] overflow-y-auto overflow-x-auto custom-scrollbar">
//               <table className="w-full text-left border-collapse min-w-max">
//                 <thead className="sticky top-0 z-10 bg-[#f8f9fa] border-b border-gray-200 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
//                   <tr>
//                     {visibleColumns.orderId && (
//                       <th className="py-3 px-4">Order ID</th>
//                     )}
//                     {visibleColumns.customer && (
//                       <th className="py-3 px-4">Customer</th>
//                     )}
//                     {visibleColumns.items && (
//                       <th className="py-3 px-4">Items & Qty</th>
//                     )}
//                     {visibleColumns.total && (
//                       <th className="py-3 px-4">Total Price</th>
//                     )}
//                     {visibleColumns.dates && (
//                       <th className="py-3 px-4">Dates</th>
//                     )}
//                     {visibleColumns.status && (
//                       <th className="py-3 px-4">Status</th>
//                     )}
//                     <th className="py-3 px-4 text-right">Actions</th>
//                   </tr>
//                 </thead>

//                 <tbody className="divide-y divide-gray-100 bg-white text-xs sm:text-sm">
//                   {paginatedOrders.map((order) => {
//                     const totalQty = order.items.reduce(
//                       (acc, it) => acc + (Number(it.qty) || 1),
//                       0,
//                     );
//                     const itemsSummary = order.items
//                       .map((it) => it.name)
//                       .join(", ");
//                     const st = STATUS_STYLE[order.status] || {
//                       dot: "bg-gray-400",
//                       text: "text-gray-700",
//                     };

//                     return (
//                       <tr
//                         key={order.id}
//                         className="hover:bg-gray-50/70 transition-colors align-middle"
//                       >
//                         {visibleColumns.orderId && (
//                           <td className="py-3.5 px-4 font-semibold text-gray-700 whitespace-nowrap">
//                             {/* ✅ Truncate ID */}
//                             {truncateId(order.id)}
//                           </td>
//                         )}

//                         {visibleColumns.customer && (
//                           <td className="py-3.5 px-4">
//                             <div className="flex items-center gap-3 min-w-[200px]">
//                               <div className="relative w-9 h-9 rounded-full overflow-hidden border border-gray-200 shrink-0 bg-emerald-50">
//                                 <Image
//                                   src={order.customer.avatar}
//                                   alt={order.customer.name}
//                                   fill
//                                   sizes="36px"
//                                   unoptimized
//                                   className="object-cover"
//                                 />
//                               </div>
//                               <div className="min-w-0">
//                                 <p className="text-xs sm:text-sm font-semibold text-gray-800 truncate">
//                                   {order.customer.name}
//                                 </p>
//                                 <p className="text-xs text-gray-500 truncate">
//                                   {order.customer.email}
//                                 </p>
//                               </div>
//                             </div>
//                           </td>
//                         )}

//                         {visibleColumns.items && (
//                           <td className="py-3.5 px-4 max-w-[240px]">
//                             <p
//                               title={itemsSummary}
//                               className="text-xs sm:text-sm font-medium text-gray-800 truncate"
//                             >
//                               {itemsSummary}
//                             </p>
//                             <p className="text-xs text-gray-500 mt-0.5">
//                               Qty: {totalQty}
//                             </p>
//                           </td>
//                         )}

//                         {visibleColumns.total && (
//                           <td className="py-3.5 px-4 font-semibold text-gray-800 whitespace-nowrap">
//                             ${Number(order.total || 0).toFixed(2)}
//                           </td>
//                         )}

//                         {visibleColumns.dates && (
//                           <td className="py-3.5 px-4 whitespace-nowrap">
//                             <p className="text-xs font-medium text-gray-700">
//                               Created: {order.createdAt || "-"}
//                             </p>
//                             <p className="text-[11px] text-gray-500 mt-0.5">
//                               Modified: {order.updatedAt || "-"}
//                             </p>
//                           </td>
//                         )}

//                         {visibleColumns.status && (
//                           <td className="py-3.5 px-4 whitespace-nowrap">
//                             <span
//                               className={`inline-flex items-center gap-1.5 text-xs font-semibold ${st.text}`}
//                             >
//                               <span
//                                 className={`w-1.5 h-1.5 rounded-full ${st.dot}`}
//                               />
//                               <span>{order.status}</span>
//                             </span>
//                           </td>
//                         )}

//                         <td className="py-3.5 px-4 text-right whitespace-nowrap">
//                           <div className="inline-flex items-center justify-end gap-1">
//                             <button
//                               type="button"
//                               onClick={() => openEditModal(order)}
//                               aria-label={`Edit order ${order.id}`}
//                               title="Edit status"
//                               className="p-1.5 rounded text-gray-500 hover:text-[#00a878] hover:bg-emerald-50 transition-colors cursor-pointer"
//                             >
//                               <LuPencil className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() => setActiveOrder(order)}
//                               aria-label={`View order ${order.id}`}
//                               title="View details"
//                               className="p-1.5 rounded text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
//                             >
//                               <LuEye className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() => handleDeleteOrder(order.id)}
//                               aria-label={`Delete order ${order.id}`}
//                               title="Delete order"
//                               className="p-1.5 rounded text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
//                             >
//                               <LuTrash2 className="w-4 h-4" />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* Mobile / Tablet Responsive Cards */}
//           <div className="md:hidden max-h-[600px] overflow-y-auto space-y-3 pr-0.5 custom-scrollbar">
//             {paginatedOrders.map((order) => {
//               const totalQty = order.items.reduce(
//                 (acc, it) => acc + (Number(it.qty) || 1),
//                 0,
//               );
//               const itemsSummary = order.items.map((it) => it.name).join(", ");
//               const st = STATUS_STYLE[order.status] || {
//                 dot: "bg-gray-400",
//                 text: "text-gray-700",
//               };

//               return (
//                 <div
//                   key={order.id}
//                   className="rounded-md border border-gray-200/90 bg-white p-4 space-y-3"
//                 >
//                   <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-gray-100">
//                     <span className="text-xs font-bold text-gray-800">
//                       {truncateId(order.id)}
//                     </span>
//                     <span
//                       className={`inline-flex items-center gap-1.5 text-xs font-semibold ${st.text}`}
//                     >
//                       <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
//                       <span>{order.status}</span>
//                     </span>
//                   </div>

//                   <div className="flex items-center gap-3">
//                     <div className="relative w-9 h-9 rounded-full overflow-hidden border border-gray-200 shrink-0 bg-emerald-50">
//                       <Image
//                         src={order.customer.avatar}
//                         alt={order.customer.name}
//                         fill
//                         sizes="36px"
//                         unoptimized
//                         className="object-cover"
//                       />
//                     </div>
//                     <div className="min-w-0">
//                       <p className="text-xs font-semibold text-gray-800 truncate">
//                         {order.customer.name}
//                       </p>
//                       <p className="text-[11px] text-gray-500 truncate">
//                         {order.customer.email}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex items-start justify-between gap-3 text-xs">
//                     <div className="min-w-0">
//                       <p className="font-medium text-gray-800 truncate">
//                         {itemsSummary}
//                       </p>
//                       <p className="text-gray-500 mt-0.5">Qty: {totalQty}</p>
//                     </div>
//                     <span className="font-bold text-gray-900 shrink-0">
//                       ${Number(order.total || 0).toFixed(2)}
//                     </span>
//                   </div>

//                   <div className="text-[11px] text-gray-500 space-y-0.5 pt-1 border-t border-gray-50">
//                     <p>Created: {order.createdAt || "-"}</p>
//                     <p>Modified: {order.updatedAt || "-"}</p>
//                   </div>

//                   <div className="pt-2 border-t border-gray-100 flex items-center justify-end gap-1.5">
//                     <button
//                       type="button"
//                       onClick={() => openEditModal(order)}
//                       className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-gray-200 text-xs font-medium text-gray-700 hover:border-[#00a878] hover:text-[#00a878] cursor-pointer"
//                     >
//                       <LuPencil className="w-3.5 h-3.5" />
//                       <span>Edit</span>
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => setActiveOrder(order)}
//                       className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-gray-200 text-xs font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
//                     >
//                       <LuEye className="w-3.5 h-3.5" />
//                       <span>View</span>
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleDeleteOrder(order.id)}
//                       className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
//                     >
//                       <LuTrash2 className="w-3.5 h-3.5" />
//                       <span>Delete</span>
//                     </button>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Pagination Bar */}
//           <div className="mt-6">
//             <PaginationBar
//               currentPage={currentPage}
//               totalPages={totalPages}
//               pageSize={pageSize}
//               onPageChange={setCurrentPage}
//               onPageSizeChange={handlePageSizeChange}
//             />
//           </div>
//         </>
//       )}

//       {/* View Order Modal */}
//       {activeOrder && (
//         <div
//           role="dialog"
//           aria-modal="true"
//           className="fixed inset-0 z-50 flex items-center justify-center p-4"
//         >
//           <div
//             onClick={() => setActiveOrder(null)}
//             className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px]"
//           />
//           <div className="relative z-10 w-full max-w-md bg-white border border-gray-200 rounded-md p-5 sm:p-6 shadow-xl space-y-4">
//             <div className="flex items-center justify-between pb-3 border-b border-gray-100">
//               <h2 className="text-base font-bold text-gray-800">
//                 Order #{activeOrder.id}
//               </h2>
//               <button
//                 type="button"
//                 onClick={() => setActiveOrder(null)}
//                 className="p-1 text-gray-400 hover:text-gray-700 rounded cursor-pointer"
//               >
//                 <LuX className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="space-y-1 text-xs text-gray-600">
//               <p>
//                 <strong className="text-gray-800">Customer:</strong>{" "}
//                 {activeOrder.customer.name} ({activeOrder.customer.email})
//               </p>
//               <p>
//                 <strong className="text-gray-800">Location:</strong>{" "}
//                 {activeOrder.location || "-"}
//               </p>
//               <p>
//                 <strong className="text-gray-800">Status:</strong>{" "}
//                 {activeOrder.status}
//               </p>
//               <p>
//                 <strong className="text-gray-800">Created:</strong>{" "}
//                 {activeOrder.createdAt || "-"}
//               </p>
//               <p>
//                 <strong className="text-gray-800">Modified:</strong>{" "}
//                 {activeOrder.updatedAt || "-"}
//               </p>
//             </div>

//             <div className="border-t border-gray-100 pt-3 space-y-2">
//               {activeOrder.items.map((item, i) => (
//                 <div
//                   key={`${activeOrder.id}-item-${i}`}
//                   className="flex items-center justify-between text-xs sm:text-sm"
//                 >
//                   <div>
//                     <p className="font-medium text-gray-800">{item.name}</p>
//                     <p className="text-xs text-gray-500">Qty: {item.qty}</p>
//                   </div>
//                   <span className="font-semibold text-gray-800">
//                     ${(item.price * item.qty).toFixed(2)}
//                   </span>
//                 </div>
//               ))}
//             </div>

//             <div className="pt-3 border-t border-gray-200 flex items-center justify-between text-sm font-bold text-gray-900">
//               <span>Total</span>
//               <span className="text-[#00a878]">
//                 ${Number(activeOrder.total || 0).toFixed(2)}
//               </span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit Order Status Modal */}
//       {editingOrder && (
//         <div
//           role="dialog"
//           aria-modal="true"
//           className="fixed inset-0 z-50 flex items-center justify-center p-4"
//         >
//           <div
//             onClick={() => setEditingOrder(null)}
//             className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px]"
//           />
//           <form
//             onSubmit={handleSaveEdit}
//             className="relative z-10 w-full max-w-sm bg-white border border-gray-200 rounded-md p-5 sm:p-6 shadow-xl space-y-4"
//           >
//             <div className="flex items-center justify-between pb-3 border-b border-gray-100">
//               <h2 className="text-base font-bold text-gray-800">
//                 Edit #{editingOrder.id}
//               </h2>
//               <button
//                 type="button"
//                 onClick={() => setEditingOrder(null)}
//                 className="p-1 text-gray-400 hover:text-gray-700 rounded cursor-pointer"
//               >
//                 <LuX className="w-5 h-5" />
//               </button>
//             </div>

//             <div>
//               <label
//                 htmlFor="orderStatusSelect"
//                 className="block text-xs font-medium text-gray-600 mb-1.5"
//               >
//                 Order Status
//               </label>
//               <select
//                 id="orderStatusSelect"
//                 value={editStatusValue}
//                 onChange={(e) => setEditStatusValue(e.target.value)}
//                 className="w-full h-10 px-3 text-sm text-gray-800 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878]"
//               >
//                 <option value="Processing">Processing</option>
//                 <option value="Delivered">Delivered</option>
//                 <option value="Cancelled">Cancelled</option>
//                 <option value="Refunded">Refunded</option>
//               </select>
//             </div>

//             <div className="flex items-center justify-end gap-2 pt-2">
//               <button
//                 type="button"
//                 onClick={() => setEditingOrder(null)}
//                 className="px-3.5 py-2 rounded border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 cursor-pointer"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="px-4 py-2 rounded bg-[#00a878] hover:bg-[#009268] text-xs font-semibold text-white cursor-pointer"
//               >
//                 Save Changes
//               </button>
//             </div>
//           </form>
//         </div>
//       )}
//     </div>
//   );
// }






// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import PaginationBar from "@/app/components/pagination/PaginationBar";
// import OrderFilters from "@/app/my-account/orders/OrderFilters";
// import OrderTable from "@/app/my-account/orders/OrderTable";
// import { ViewOrderModal, EditOrderModal } from "@/app/my-account/orders/OrderModals";
// import { LuPackage, LuX, LuCheck } from "react-icons/lu";

// // JSON ডাটাবেস ইমপোর্ট
// import ordersData from "@/app/data/orders.json";

// // API Adapter (মক)
// async function fetchOrdersFromDb() {
//   await new Promise((resolve) => setTimeout(resolve, 150));
//   return [...ordersData];
// }

// async function updateOrderStatusInDb(orderId, nextStatus) {
//   await new Promise((resolve) => setTimeout(resolve, 150));
//   // রিয়েল ডাটাবেসে এখানে PATCH কল হবে
//   return ordersData.map((ord) =>
//     ord.id === orderId ? { ...ord, status: nextStatus, updatedAt: new Date().toLocaleDateString("en-GB") } : ord
//   );
// }

// async function deleteOrderFromDb(orderId) {
//   await new Promise((resolve) => setTimeout(resolve, 150));
//   // রিয়েল ডাটাবেসে এখানে DELETE কল হবে
//   return ordersData.filter((ord) => ord.id !== orderId);
// }

// export default function OrdersPage() {
//   const [orders, setOrders] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [feedback, setFeedback] = useState("");

//   // States: Search & Filter
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filterStatus, setFilterStatus] = useState("All");
//   const [showFilterDropdown, setShowFilterDropdown] = useState(false);
//   const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
//   const [minPrice, setMinPrice] = useState("");
//   const [maxPrice, setMaxPrice] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   // States: Column Toggle (ডিফল্টভাবে orderId: true)
//   const [visibleColumns, setVisibleColumns] = useState({
//     orderId: true,
//     customer: true,
//     items: true,
//     total: true,
//     dates: true,
//     status: true,
//   });
//   const [showColumnMenu, setShowColumnMenu] = useState(false);

//   // States: Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize] = useState(10);

//   // States: Modals
//   const [activeOrder, setActiveOrder] = useState(null);
//   const [editingOrder, setEditingOrder] = useState(null);
//   const [editStatusValue, setEditStatusValue] = useState("Processing");

//   // Fetch Data
//   useEffect(() => {
//     let active = true;
//     (async () => {
//       const data = await fetchOrdersFromDb();
//       if (!active) return;
//       setOrders(data);
//       setIsLoading(false);
//     })();
//     return () => { active = false; };
//   }, []);

//   // Filter & Search Logic
//   const filteredOrders = useMemo(() => {
//     let result = orders;

//     // Status Filter
//     if (filterStatus !== "All") {
//       result = result.filter((order) => order.status === filterStatus);
//     }

//     // Search
//     if (searchQuery.trim()) {
//       const q = searchQuery.toLowerCase();
//       result = result.filter(
//         (order) =>
//           order.id.toLowerCase().includes(q) ||
//           order.customer.name.toLowerCase().includes(q) ||
//           order.customer.email.toLowerCase().includes(q)
//       );
//     }

//     // Price Filter
//     if (minPrice !== "" || maxPrice !== "") {
//       const min = minPrice !== "" ? parseFloat(minPrice) : 0;
//       const max = maxPrice !== "" ? parseFloat(maxPrice) : Infinity;
//       result = result.filter((order) => order.total >= min && order.total <= max);
//     }

//     // Date Filter
//     if (startDate || endDate) {
//       const parseDate = (dateStr) => {
//         if (!dateStr) return null;
//         const parts = dateStr.split("/");
//         if (parts.length === 3) return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`).getTime();
//         return null;
//       };
//       const start = startDate ? new Date(startDate).getTime() : 0;
//       const end = endDate ? new Date(endDate).getTime() : Infinity;
//       result = result.filter((order) => {
//         const orderTime = parseDate(order.createdAt);
//         return orderTime && orderTime >= start && orderTime <= end;
//       });
//     }

//     return result;
//   }, [orders, filterStatus, searchQuery, minPrice, maxPrice, startDate, endDate]);

//   const totalPages = Math.ceil(filteredOrders.length / pageSize) || 1;
//   const paginatedOrders = useMemo(() => {
//     const start = (currentPage - 1) * pageSize;
//     return filteredOrders.slice(start, start + pageSize);
//   }, [filteredOrders, currentPage, pageSize]);

//   // Handlers
//   const toggleColumn = (col) => setVisibleColumns((prev) => ({ ...prev, [col]: !prev[col] }));

//   const openEditModal = (order) => {
//     setEditingOrder(order);
//     setEditStatusValue(order.status);
//   };

//   const handleSaveEdit = async (e) => {
//     e.preventDefault();
//     if (!editingOrder) return;
//     const updated = await updateOrderStatusInDb(editingOrder.id, editStatusValue);
//     setOrders(updated);
//     setFeedback(`Order #${editingOrder.id} status updated to ${editStatusValue}.`);
//     setEditingOrder(null);
//   };

//   const handleDeleteOrder = async (orderId) => {
//     const updated = await deleteOrderFromDb(orderId);
//     setOrders(updated);
//     setFeedback(`Order #${orderId} removed.`);
//   };

//   return (
//     <div className="w-full bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)] min-h-[600px] flex flex-col">
//       {/* Header & Total Count */}
//       <div className="pb-5 mb-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
//         <div>
//           <h1 className="text-lg sm:text-xl font-bold text-gray-800">My Orders</h1>
//           <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
//             Track your orders, items, dates, and status
//           </p>
//         </div>
//         {/* টোটাল অর্ডার সংখ্যা */}
//         <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-md text-xs sm:text-sm font-semibold text-[#00a878]">
//           <LuPackage className="w-4 h-4" />
//           Total Orders: {filteredOrders.length}
//         </div>
//       </div>

//       {/* Filter & Search Component */}
//       <OrderFilters
//         searchQuery={searchQuery} setSearchQuery={setSearchQuery}
//         filterStatus={filterStatus} setFilterStatus={setFilterStatus}
//         showFilterDropdown={showFilterDropdown} setShowFilterDropdown={setShowFilterDropdown}
//         showColumnMenu={showColumnMenu} setShowColumnMenu={setShowColumnMenu}
//         visibleColumns={visibleColumns} toggleColumn={toggleColumn}
//         minPrice={minPrice} setMinPrice={setMinPrice}
//         maxPrice={maxPrice} setMaxPrice={setMaxPrice}
//         startDate={startDate} setStartDate={setStartDate}
//         endDate={endDate} setEndDate={setEndDate}
//         showAdvancedFilter={showAdvancedFilter} setShowAdvancedFilter={setShowAdvancedFilter}
//       />

//       {/* Feedback Message */}
//       {feedback && (
//         <div className="mb-4 flex items-center justify-between gap-2 rounded border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-800">
//           <div className="flex items-center gap-2">
//             <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
//             <span>{feedback}</span>
//           </div>
//           <button onClick={() => setFeedback("")} aria-label="Dismiss" className="text-emerald-700 hover:text-emerald-950 cursor-pointer">
//             <LuX className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* Table Area */}
//       <div className="flex-1">
//         {isLoading ? (
//           <div className="space-y-3 animate-pulse">
//             <div className="h-16 bg-gray-100 rounded" />
//             <div className="h-16 bg-gray-100 rounded" />
//             <div className="h-16 bg-gray-100 rounded" />
//           </div>
//         ) : filteredOrders.length === 0 ? (
//           <div className="border border-dashed border-gray-300 rounded-md py-12 px-4 text-center bg-gray-50/50">
//             <div className="w-11 h-11 rounded-full bg-emerald-50 text-[#00a878] flex items-center justify-center mx-auto mb-3">
//               <LuPackage className="w-5 h-5" />
//             </div>
//             <p className="text-sm font-semibold text-gray-700 mb-1">No orders found</p>
//             <p className="text-xs text-gray-500 mb-4">Try adjusting your search or filter.</p>
//           </div>
//         ) : (
//           <OrderTable
//             paginatedOrders={paginatedOrders}
//             visibleColumns={visibleColumns}
//             onEdit={openEditModal}
//             onView={setActiveOrder}
//             onDelete={handleDeleteOrder}
//           />
//         )}
//       </div>

//       {/* Pagination (Only shows if data exists) */}
//       {!isLoading && filteredOrders.length > 0 && (
//         <div className="mt-4 pt-4 border-t border-gray-100">
//           <PaginationBar
//             currentPage={currentPage}
//             totalPages={totalPages}
//             pageSize={pageSize}
//             onPageChange={setCurrentPage}
//             onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); }}
//           />
//         </div>
//       )}

//       {/* Modals */}
//       {activeOrder && <ViewOrderModal order={activeOrder} onClose={() => setActiveOrder(null)} />}
//       {editingOrder && (
//         <EditOrderModal
//           order={editingOrder}
//           statusValue={editStatusValue}
//           setStatusValue={setEditStatusValue}
//           onSave={handleSaveEdit}
//           onClose={() => setEditingOrder(null)}
//         />
//       )}
//     </div>
//   );
// }










// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import PaginationBar from "@/app/components/pagination/PaginationBar";
// import OrderFilters from "@/app/my-account/orders/OrderFilters";
// import OrderTable from "@/app/my-account/orders/OrderTable";
// import { ViewOrderModal, EditOrderModal } from "@/app/my-account/orders/OrderModals";
// import { LuPackage, LuX, LuCheck, LuRotateCcw } from "react-icons/lu"; // ✅ LuRotateCcw যোগ করা হয়েছে

// // JSON ডাটাবেস ইমপোর্ট
// import ordersData from "@/app/data/orders.json";

// // API Adapter (মক)
// async function fetchOrdersFromDb() {
//   await new Promise((resolve) => setTimeout(resolve, 150));
//   return [...ordersData];
// }

// async function updateOrderStatusInDb(orderId, nextStatus) {
//   await new Promise((resolve) => setTimeout(resolve, 150));
//   return ordersData.map((ord) =>
//     ord.id === orderId ? { ...ord, status: nextStatus, updatedAt: new Date().toLocaleDateString("en-GB") } : ord
//   );
// }

// async function deleteOrderFromDb(orderId) {
//   await new Promise((resolve) => setTimeout(resolve, 150));
//   return ordersData.filter((ord) => ord.id !== orderId);
// }

// export default function OrdersPage() {
//   const [orders, setOrders] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [feedback, setFeedback] = useState("");

//   // States: Search & Filter
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filterStatus, setFilterStatus] = useState("All");
//   const [showFilterDropdown, setShowFilterDropdown] = useState(false);
//   const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
//   const [minPrice, setMinPrice] = useState("");
//   const [maxPrice, setMaxPrice] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   // States: Column Toggle
//   const [visibleColumns, setVisibleColumns] = useState({
//     orderId: true,
//     customer: true,
//     items: true,
//     total: true,
//     dates: true,
//     status: true,
//   });
//   const [showColumnMenu, setShowColumnMenu] = useState(false);

//   // States: Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize] = useState(10);

//   // States: Modals
//   const [activeOrder, setActiveOrder] = useState(null);
//   const [editingOrder, setEditingOrder] = useState(null);
//   const [editStatusValue, setEditStatusValue] = useState("Processing");

//   // Fetch Data
//   useEffect(() => {
//     let active = true;
//     (async () => {
//       const data = await fetchOrdersFromDb();
//       if (!active) return;
//       setOrders(data);
//       setIsLoading(false);
//     })();
//     return () => { active = false; };
//   }, []);

//   // ✅ Reset Handler
//   const handleReset = () => {
//     setSearchQuery("");
//     setFilterStatus("All");
//     setMinPrice("");
//     setMaxPrice("");
//     setStartDate("");
//     setEndDate("");
//     setCurrentPage(1);
//     setShowAdvancedFilter(false);
//   };

//   // ✅ চেক করা হচ্ছে কোনো ফিল্টার/সার্চ অ্যাক্টিভ আছে কিনা
//   const isFilterActive = 
//     searchQuery.trim() !== "" || 
//     filterStatus !== "All" || 
//     minPrice !== "" || 
//     maxPrice !== "" || 
//     startDate !== "" || 
//     endDate !== "";

//   // Filter & Search Logic
//   const filteredOrders = useMemo(() => {
//     let result = orders;

//     if (filterStatus !== "All") {
//       result = result.filter((order) => order.status === filterStatus);
//     }

//     if (searchQuery.trim()) {
//       const q = searchQuery.toLowerCase();
//       result = result.filter(
//         (order) =>
//           order.id.toLowerCase().includes(q) ||
//           order.customer.name.toLowerCase().includes(q) ||
//           order.customer.email.toLowerCase().includes(q)
//       );
//     }

//     if (minPrice !== "" || maxPrice !== "") {
//       const min = minPrice !== "" ? parseFloat(minPrice) : 0;
//       const max = maxPrice !== "" ? parseFloat(maxPrice) : Infinity;
//       result = result.filter((order) => order.total >= min && order.total <= max);
//     }

//     if (startDate || endDate) {
//       const parseDate = (dateStr) => {
//         if (!dateStr) return null;
//         const parts = dateStr.split("/");
//         if (parts.length === 3) return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`).getTime();
//         return null;
//       };
//       const start = startDate ? new Date(startDate).getTime() : 0;
//       const end = endDate ? new Date(endDate).getTime() : Infinity;
//       result = result.filter((order) => {
//         const orderTime = parseDate(order.createdAt);
//         return orderTime && orderTime >= start && orderTime <= end;
//       });
//     }

//     return result;
//   }, [orders, filterStatus, searchQuery, minPrice, maxPrice, startDate, endDate]);

//   const totalPages = Math.ceil(filteredOrders.length / pageSize) || 1;
//   const paginatedOrders = useMemo(() => {
//     const start = (currentPage - 1) * pageSize;
//     return filteredOrders.slice(start, start + pageSize);
//   }, [filteredOrders, currentPage, pageSize]);

//   // Handlers
//   const toggleColumn = (col) => setVisibleColumns((prev) => ({ ...prev, [col]: !prev[col] }));

//   const openEditModal = (order) => {
//     setEditingOrder(order);
//     setEditStatusValue(order.status);
//   };

//   const handleSaveEdit = async (e) => {
//     e.preventDefault();
//     if (!editingOrder) return;
//     const updated = await updateOrderStatusInDb(editingOrder.id, editStatusValue);
//     setOrders(updated);
//     setFeedback(`Order #${editingOrder.id} status updated to ${editStatusValue}.`);
//     setEditingOrder(null);
//   };

//   const handleDeleteOrder = async (orderId) => {
//     const updated = await deleteOrderFromDb(orderId);
//     setOrders(updated);
//     setFeedback(`Order #${orderId} removed.`);
//   };

//   return (
//     // ✅ max-h এবং overflow-y-auto দিয়ে পুরো কার্ডটিকে স্ক্রলেবল করা হলো
//     <div className="w-full bg-white border border-gray-200/90 rounded-md shadow-[0_2px_10px_rgba(15,23,42,0.03)] h-[calc(100vh-140px)] flex flex-col overflow-hidden">
      
//       {/* ✅ Sticky Header & Filters (স্ক্রল করলেও উপরে আটকে থাকবে) */}
//       <div className="sticky top-0 z-20 bg-white px-5 sm:px-7 pt-5 sm:pt-7 pb-4 border-b border-gray-100 shadow-sm rounded-t-md shrink-0">
        
//         {/* Title & Total Orders */}
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
//           <div>
//             <h1 className="text-lg sm:text-xl font-bold text-gray-800">My Orders</h1>
//             <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
//               Track your orders, items, dates, and status
//             </p>
//           </div>
          
//           <div className="flex items-center gap-2">
//             {/* ✅ Reset বাটন (শুধু ফিল্টার অ্যাক্টিভ থাকলে দেখাবে) */}
//             {isFilterActive && (
//               <button
//                 onClick={handleReset}
//                 className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-gray-200 text-gray-600 bg-white hover:bg-gray-50 transition-colors text-xs font-semibold cursor-pointer"
//                 title="Reset Filters"
//               >
//                 <LuRotateCcw className="w-3.5 h-3.5" />
//                 <span>Reset</span>
//               </button>
//             )}

//             <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-md text-xs sm:text-sm font-semibold text-[#00a878]">
//               <LuPackage className="w-4 h-4" />
//               Total Orders: {filteredOrders.length}
//             </div>
//           </div>
//         </div>

//         {/* Filter & Search Component */}
//         <OrderFilters
//           searchQuery={searchQuery} setSearchQuery={setSearchQuery}
//           filterStatus={filterStatus} setFilterStatus={setFilterStatus}
//           showFilterDropdown={showFilterDropdown} setShowFilterDropdown={setShowFilterDropdown}
//           showColumnMenu={showColumnMenu} setShowColumnMenu={setShowColumnMenu}
//           visibleColumns={visibleColumns} toggleColumn={toggleColumn}
//           minPrice={minPrice} setMinPrice={setMinPrice}
//           maxPrice={maxPrice} setMaxPrice={setMaxPrice}
//           startDate={startDate} setStartDate={setStartDate}
//           endDate={endDate} setEndDate={setEndDate}
//           showAdvancedFilter={showAdvancedFilter} setShowAdvancedFilter={setShowAdvancedFilter}
//         />

//         {/* Feedback Message */}
//         {feedback && (
//           <div className="mt-4 flex items-center justify-between gap-2 rounded border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-800">
//             <div className="flex items-center gap-2">
//               <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
//               <span>{feedback}</span>
//             </div>
//             <button onClick={() => setFeedback("")} aria-label="Dismiss" className="text-emerald-700 hover:text-emerald-950 cursor-pointer">
//               <LuX className="w-4 h-4" />
//             </button>
//           </div>
//         )}
//       </div>

//       {/* ✅ Scrollable Table Area */}
//       <div className="flex-1 overflow-y-auto overflow-x-auto custom-scrollbar p-5 sm:p-7 pt-0">
//         {isLoading ? (
//           <div className="space-y-3 animate-pulse mt-4">
//             <div className="h-16 bg-gray-100 rounded" />
//             <div className="h-16 bg-gray-100 rounded" />
//             <div className="h-16 bg-gray-100 rounded" />
//           </div>
//         ) : filteredOrders.length === 0 ? (
//           <div className="border border-dashed border-gray-300 rounded-md py-12 px-4 text-center bg-gray-50/50 mt-4">
//             <div className="w-11 h-11 rounded-full bg-emerald-50 text-[#00a878] flex items-center justify-center mx-auto mb-3">
//               <LuPackage className="w-5 h-5" />
//             </div>
//             <p className="text-sm font-semibold text-gray-700 mb-1">No orders found</p>
//             <p className="text-xs text-gray-500 mb-4">Try adjusting your search or filter.</p>
//           </div>
//         ) : (
//           <OrderTable
//             paginatedOrders={paginatedOrders}
//             visibleColumns={visibleColumns}
//             onEdit={openEditModal}
//             onView={setActiveOrder}
//             onDelete={handleDeleteOrder}
//           />
//         )}
//       </div>

//       {/* ✅ Sticky Footer (Pagination) */}
//       {!isLoading && filteredOrders.length > 0 && (
//         <div className="sticky bottom-0 z-20 bg-white px-5 sm:px-7 py-4 border-t border-gray-100 rounded-b-md shrink-0">
//           <PaginationBar
//             currentPage={currentPage}
//             totalPages={totalPages}
//             pageSize={pageSize}
//             onPageChange={setCurrentPage}
//             onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); }}
//           />
//         </div>
//       )}

//       {/* Modals */}
//       {activeOrder && <ViewOrderModal order={activeOrder} onClose={() => setActiveOrder(null)} />}
//       {editingOrder && (
//         <EditOrderModal
//           order={editingOrder}
//           statusValue={editStatusValue}
//           setStatusValue={setEditStatusValue}
//           onSave={handleSaveEdit}
//           onClose={() => setEditingOrder(null)}
//         />
//       )}
//     </div>
//   );
// }



"use client";

import React, { useEffect, useMemo, useState } from "react";
import PaginationBar from "@/app/components/pagination/PaginationBar";
import OrderFilters from "@/app/my-account/orders/OrderFilters";
import OrderTable from "@/app/my-account/orders/OrderTable";
import { ViewOrderModal, EditOrderModal } from "@/app/my-account/orders/OrderModals";
import { LuPackage, LuX, LuCheck, LuRotateCcw } from "react-icons/lu";

import ordersData from "@/app/data/orders.json";

async function fetchOrdersFromDb() {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return [...ordersData];
}

async function updateOrderStatusInDb(orderId, nextStatus) {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return ordersData.map((ord) =>
    ord.id === orderId ? { ...ord, status: nextStatus, updatedAt: new Date().toLocaleDateString("en-GB") } : ord
  );
}

async function deleteOrderFromDb(orderId) {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return ordersData.filter((ord) => ord.id !== orderId);
}

// ✅ ডিফল্ট কলাম সেট (রিসেট করার জন্য)
const DEFAULT_COLUMNS = {
  orderId: true,
  customer: true,
  items: true,
  total: true,
  dates: true,
  status: true,
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState("");

  // States: Search & Filter
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // States: Column Toggle
  const [visibleColumns, setVisibleColumns] = useState(DEFAULT_COLUMNS);
  const [showColumnMenu, setShowColumnMenu] = useState(false);

  // States: Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // States: Modals
  const [activeOrder, setActiveOrder] = useState(null);
  const [editingOrder, setEditingOrder] = useState(null);
  const [editStatusValue, setEditStatusValue] = useState("Processing");

  useEffect(() => {
    let active = true;
    (async () => {
      const data = await fetchOrdersFromDb();
      if (!active) return;
      setOrders(data);
      setIsLoading(false);
    })();
    return () => { active = false; };
  }, []);

  // ✅ আপডেট করা Reset Handler (Toggle Columns সহ সবকিছু রিসেট হবে)
  const handleReset = () => {
    setSearchQuery("");
    setFilterStatus("All");
    setMinPrice("");
    setMaxPrice("");
    setStartDate("");
    setEndDate("");
    setCurrentPage(1);
    setShowAdvancedFilter(false);
    setVisibleColumns(DEFAULT_COLUMNS); // ✅ Toggle Columns রিসেট
  };

  // ✅ চেক করা হচ্ছে কোনো ফিল্টার/সার্চ/কলাম অ্যাক্টিভ আছে কিনা
  const isFilterActive = 
    searchQuery.trim() !== "" || 
    filterStatus !== "All" || 
    minPrice !== "" || 
    maxPrice !== "" || 
    startDate !== "" || 
    endDate !== "" ||
    JSON.stringify(visibleColumns) !== JSON.stringify(DEFAULT_COLUMNS); // ✅ কলাম চেঞ্জ হলেও Reset দেখাবে

  // Filter & Search Logic
  const filteredOrders = useMemo(() => {
    let result = orders;

    if (filterStatus !== "All") {
      result = result.filter((order) => order.status === filterStatus);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (order) =>
          order.id.toLowerCase().includes(q) ||
          order.customer.name.toLowerCase().includes(q) ||
          order.customer.email.toLowerCase().includes(q)
      );
    }

    if (minPrice !== "" || maxPrice !== "") {
      const min = minPrice !== "" ? parseFloat(minPrice) : 0;
      const max = maxPrice !== "" ? parseFloat(maxPrice) : Infinity;
      result = result.filter((order) => order.total >= min && order.total <= max);
    }

    if (startDate || endDate) {
      const parseDate = (dateStr) => {
        if (!dateStr) return null;
        const parts = dateStr.split("/");
        if (parts.length === 3) return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`).getTime();
        return null;
      };
      const start = startDate ? new Date(startDate).getTime() : 0;
      const end = endDate ? new Date(endDate).getTime() : Infinity;
      result = result.filter((order) => {
        const orderTime = parseDate(order.createdAt);
        return orderTime && orderTime >= start && orderTime <= end;
      });
    }

    return result;
  }, [orders, filterStatus, searchQuery, minPrice, maxPrice, startDate, endDate]);

  const totalPages = Math.ceil(filteredOrders.length / pageSize) || 1;
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredOrders.slice(start, start + pageSize);
  }, [filteredOrders, currentPage, pageSize]);

  const toggleColumn = (col) => setVisibleColumns((prev) => ({ ...prev, [col]: !prev[col] }));

  const openEditModal = (order) => {
    setEditingOrder(order);
    setEditStatusValue(order.status);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingOrder) return;
    const updated = await updateOrderStatusInDb(editingOrder.id, editStatusValue);
    setOrders(updated);
    setFeedback(`Order #${editingOrder.id} status updated to ${editStatusValue}.`);
    setEditingOrder(null);
  };

  const handleDeleteOrder = async (orderId) => {
    const updated = await deleteOrderFromDb(orderId);
    setOrders(updated);
    setFeedback(`Order #${orderId} removed.`);
  };

  return (
    // ✅ h-[calc(100vh-140px)] এবং overflow-hidden সরিয়ে দেওয়া হলো, যাতে ব্রাউজারের স্ক্রলবার কাজ করে
    <div className="w-full bg-white border border-gray-200/90 rounded-md shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex flex-col">
      
      {/* ✅ Sticky Header & Filters */}
      <div className="sticky top-30 z-20 bg-white px-5 sm:px-7 pt-5 sm:pt-7 pb-4 border-b border-gray-100 shadow-sm rounded-t-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-gray-800">My Orders</h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Track your orders, items, dates, and status
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            {isFilterActive && (
              // <button
              //   onClick={handleReset}
              //   className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-gray-200 text-gray-600 bg-white hover:bg-gray-50 transition-colors text-xs font-semibold cursor-pointer"
              //   title="Reset Filters"
              // >
              //   <LuRotateCcw className="w-3.5 h-3.5" />
              //   <span>Reset</span>
              // </button>
              <button
                type="button"
                onClick={handleReset}
                className="group inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-amber-500 hover:bg-orange-500 text-white text-xs sm:text-sm font-semibold transform transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                <LuRotateCcw
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:-rotate-360"
                />
                <span>Reset</span>
              </button>
            )}

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-md text-xs sm:text-sm font-semibold text-[#00a878]">
              <LuPackage className="w-4 h-4" />
              Total Orders: {filteredOrders.length}
            </div>
          </div>
        </div>

        <OrderFilters
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          filterStatus={filterStatus} setFilterStatus={setFilterStatus}
          showFilterDropdown={showFilterDropdown} setShowFilterDropdown={setShowFilterDropdown}
          showColumnMenu={showColumnMenu} setShowColumnMenu={setShowColumnMenu}
          visibleColumns={visibleColumns} toggleColumn={toggleColumn}
          minPrice={minPrice} setMinPrice={setMinPrice}
          maxPrice={maxPrice} setMaxPrice={setMaxPrice}
          startDate={startDate} setStartDate={setStartDate}
          endDate={endDate} setEndDate={setEndDate}
          showAdvancedFilter={showAdvancedFilter} setShowAdvancedFilter={setShowAdvancedFilter}
        />

        {feedback && (
          <div className="mt-4 flex items-center justify-between gap-2 rounded border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-800">
            <div className="flex items-center gap-2">
              <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
              <span>{feedback}</span>
            </div>
            <button onClick={() => setFeedback("")} aria-label="Dismiss" className="text-emerald-700 hover:text-emerald-950 cursor-pointer">
              <LuX className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* ✅ টেবিল এরিয়া (ভেতরে overflow-y-auto নেই, তাই কোনো স্ক্রলবার আসবে না, পুরো পেজ স্ক্রল হবে) */}
      <div className="flex-1 p-5 sm:p-7 pt-0">
        {isLoading ? (
          <div className="space-y-3 animate-pulse mt-4">
            <div className="h-16 bg-gray-100 rounded" />
            <div className="h-16 bg-gray-100 rounded" />
            <div className="h-16 bg-gray-100 rounded" />
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="border border-dashed border-gray-300 rounded-md py-12 px-4 text-center bg-gray-50/50 mt-4">
            <div className="w-11 h-11 rounded-full bg-emerald-50 text-[#00a878] flex items-center justify-center mx-auto mb-3">
              <LuPackage className="w-5 h-5" />
            </div>
            <p className="text-sm font-semibold text-gray-700 mb-1">No orders found</p>
            <p className="text-xs text-gray-500 mb-4">Try adjusting your search or filter.</p>
          </div>
        ) : (
          <OrderTable
            paginatedOrders={paginatedOrders}
            visibleColumns={visibleColumns}
            onEdit={openEditModal}
            onView={setActiveOrder}
            onDelete={handleDeleteOrder}
          />
        )}
      </div>

      {/* ✅ Pagination (Sticky bottom নয়, স্বাভাবিকভাবে থাকবে) */}
      {!isLoading && filteredOrders.length > 0 && (
        <div className="px-5 sm:px-7 py-4 border-t border-gray-100 rounded-b-md">
          <PaginationBar
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); }}
          />
        </div>
      )}

      {activeOrder && <ViewOrderModal order={activeOrder} onClose={() => setActiveOrder(null)} />}
      {editingOrder && (
        <EditOrderModal
          order={editingOrder}
          statusValue={editStatusValue}
          setStatusValue={setEditStatusValue}
          onSave={handleSaveEdit}
          onClose={() => setEditingOrder(null)}
        />
      )}
    </div>
  );
}