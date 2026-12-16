// "use client";

// import React, { useState, useSyncExternalStore } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { useSelector, useDispatch } from "react-redux";
// import { clearCart } from "@/app/store/slices/cartSlice";
// import { LuPlus, LuX, LuCheck } from "react-icons/lu";

// const FREE_SHIPPING_THRESHOLD = 100;

// const emptySubscribe = () => () => {};

// function useIsClient() {
//   return useSyncExternalStore(
//     emptySubscribe,
//     () => true,
//     () => false
//   );
// }

// const resolveImageSrc = (src) => {
//   if (typeof src !== "string" || !src.trim()) return "";
//   const trimmed = src.trim();
//   if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
//     return trimmed;
//   }
//   return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
// };

// const INITIAL_ADDRESSES = [
//   {
//     id: "addr-1",
//     label: "Home",
//     fullName: "Alex Johnson",
//     addressLine1: "123 Main Street, Apt 4B",
//     addressLine2: "New York, NY 10001",
//     phone: "+1 (555) 123-4567",
//   },
//   {
//     id: "addr-2",
//     label: "Office",
//     fullName: "Sarah Williams",
//     addressLine1: "456 Elm Street, Suite 200",
//     addressLine2: "New York, NY 10002",
//     phone: "+1 (555) 987-6543",
//   },
// ];

// const EMPTY_FORM = {
//   label: "Home",
//   fullName: "",
//   addressLine1: "",
//   addressLine2: "",
//   phone: "",
// };

// const Checkout = () => {
//   const isClient = useIsClient();
//   const dispatch = useDispatch();
//   const cartItems = useSelector((state) => state.cart?.items ?? []);
//   const cartItem = useSelector((state) => state);
//   console.log(cartItem)

//   const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
//   const [selectedAddressId, setSelectedAddressId] = useState(
//     INITIAL_ADDRESSES[0].id
//   );

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [formData, setFormData] = useState(EMPTY_FORM);
//   const [formError, setFormError] = useState("");
//   const [orderMessage, setOrderMessage] = useState("");

//   if (!isClient) {
//     return (
//       <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
//           <div className="lg:col-span-8 h-96 bg-gray-100 rounded-md" />
//           <div className="lg:col-span-4 h-80 bg-gray-100 rounded-md" />
//         </div>
//       </section>
//     );
//   }

//   const subtotal = cartItems.reduce((sum, item) => {
//     const price = Number(item.price) || 0;
//     const qty = Number(item.quantity) || 1;
//     return sum + price * qty;
//   }, 0);

//   const shippingFee =
//     cartItems.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 10;
//   const grandTotal = subtotal + shippingFee;

//   const selectedAddress =
//     addresses.find((a) => a.id === selectedAddressId) || addresses[0];

//   const openAddModal = () => {
//     setEditingId(null);
//     setFormData(EMPTY_FORM);
//     setFormError("");
//     setIsModalOpen(true);
//   };

//   const openEditModal = (e, addr) => {
//     e.stopPropagation();
//     setEditingId(addr.id);
//     setFormData({
//       label: addr.label || "Home",
//       fullName: addr.fullName || "",
//       addressLine1: addr.addressLine1 || "",
//       addressLine2: addr.addressLine2 || "",
//       phone: addr.phone || "",
//     });
//     setFormError("");
//     setIsModalOpen(true);
//   };

//   const handleFormChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     if (formError) setFormError("");
//   };

//   const handleSaveAddress = (e) => {
//     e.preventDefault();
//     if (!formData.fullName.trim()) {
//       setFormError("Full name is required.");
//       return;
//     }
//     if (!formData.addressLine1.trim()) {
//       setFormError("Street / house address is required.");
//       return;
//     }
//     if (!formData.phone.trim()) {
//       setFormError("Phone number is required.");
//       return;
//     }

//     if (editingId) {
//       setAddresses((prev) =>
//         prev.map((item) =>
//           item.id === editingId ? { ...item, ...formData } : item
//         )
//       );
//       setSelectedAddressId(editingId);
//     } else {
//       const newId = `addr-${Date.now()}`;
//       const newAddr = { id: newId, ...formData };
//       setAddresses((prev) => [newAddr, ...prev]);
//       setSelectedAddressId(newId);
//     }

//     setIsModalOpen(false);
//     setEditingId(null);
//     setFormData(EMPTY_FORM);
//   };

//   const handleCheckout = () => {
//     if (!selectedAddress) {
//       setOrderMessage("Please select a delivery address first.");
//       return;
//     }
//     if (cartItems.length === 0) {
//       setOrderMessage("Your cart is empty.");
//       return;
//     }

//     dispatch(clearCart());
//     setOrderMessage(
//       `Order placed for ${selectedAddress.fullName} (${selectedAddress.label})!`
//     );
//   };
//   return (
//     <section className="min-h-[calc(100vh-140px)] bg-[#f7f9f8] py-7 sm:py-10 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-[1400px] mx-auto">
//         {orderMessage && (
//           <div className="mb-5 flex items-center justify-between gap-3 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-800">
//             <div className="flex items-center gap-2">
//               <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
//               <span>{orderMessage}</span>
//             </div>
//             <button
//               type="button"
//               onClick={() => setOrderMessage("")}
//               aria-label="Dismiss message"
//               className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
//             >
//               <LuX className="w-4 h-4" />
//             </button>
//           </div>
//         )}

//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
//           {/* বাম পাশ: Select Delivery Address */}
//           <div className="lg:col-span-8 bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
//             <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-gray-100">
//               <h1 className="text-lg sm:text-xl font-bold text-gray-800">
//                 Select Delivery Address
//               </h1>

//               <button
//                 type="button"
//                 onClick={openAddModal}
//                 className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[#00a878] text-[#00a878] hover:bg-[#00a878] hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
//               >
//                 <LuPlus className="w-4 h-4" />
//                 <span>Add New Address</span>
//               </button>
//             </div>

//             <div className="space-y-4">
//               {addresses.map((addr) => {
//                 const isSelected = addr.id === selectedAddressId;

//                 return (
//                   <div
//                     key={addr.id}
//                     role="radio"
//                     aria-checked={isSelected}
//                     tabIndex={0}
//                     onClick={() => setSelectedAddressId(addr.id)}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         setSelectedAddressId(addr.id);
//                       }
//                     }}
//                     className={`group relative rounded-md border p-4 sm:p-5 transition-all cursor-pointer select-none ${
//                       isSelected
//                         ? "bg-[#eefaf5] border-[#bfe8d8]"
//                         : "bg-[#f5f6f7] border-gray-200/80 hover:border-gray-300"
//                     }`}
//                   >
//                     <div className="flex items-start justify-between gap-3">
//                       <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
//                         {/* কাস্টম রেডিও ইন্ডিকেটর */}
//                         <span
//                           className={`mt-0.5 w-4 h-4 shrink-0 rounded-full border flex items-center justify-center transition-colors ${
//                             isSelected
//                               ? "border-[#00a878] bg-white"
//                               : "border-gray-600 bg-transparent"
//                           }`}
//                         >
//                           {isSelected && (
//                             <span className="w-2 h-2 rounded-full bg-[#00a878]" />
//                           )}
//                         </span>

//                         <div className="min-w-0 space-y-1">
//                           <p className="text-xs font-medium text-gray-500">
//                             {addr.label}
//                           </p>
//                           <p className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wide">
//                             {addr.fullName}
//                           </p>
//                           <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
//                             {addr.addressLine1}
//                           </p>
//                           {addr.addressLine2 && (
//                             <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
//                               {addr.addressLine2}
//                             </p>
//                           )}
//                           <p className="text-xs sm:text-sm font-medium text-gray-700 pt-0.5">
//                             {addr.phone}
//                           </p>
//                         </div>
//                       </div>

//                       <button
//                         type="button"
//                         onClick={(e) => openEditModal(e, addr)}
//                         className="text-xs font-bold uppercase tracking-wider text-[#00a878] hover:text-[#00855e] px-2 py-1 rounded hover:bg-white/70 transition-colors shrink-0 cursor-pointer"
//                       >
//                         EDIT
//                       </button>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* ডান পাশ: Your Order সামারি */}
//           <aside className="lg:col-span-4 bg-white border border-gray-200/90 rounded-md p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] lg:sticky lg:top-24">
//             <h2 className="text-lg sm:text-xl font-bold text-gray-800 pb-4 border-b border-gray-200">
//               Your Order
//             </h2>

//             <div className="flex items-center justify-between text-xs font-bold text-gray-700 py-3 border-b border-gray-200">
//               <span>Product</span>
//               <span>Subtotal</span>
//             </div>

//             {cartItems.length === 0 ? (
//               <div className="py-8 text-center">
//                 <p className="text-sm text-gray-500 mb-3">
//                   Your cart is currently empty.
//                 </p>
//                 <Link
//                   href="/products"
//                   className="inline-block text-xs font-semibold text-[#00a878] hover:underline"
//                 >
//                   Browse Products
//                 </Link>
//               </div>
//             ) : (
//               <div className="divide-y divide-gray-100 max-h-[360px] overflow-y-auto pr-1">
//                 {cartItems.map((item, idx) => {
//                   const price = Number(item.price) || 0;
//                   const qty = Number(item.quantity) || 1;
//                   const lineTotal = price * qty;

//                   const rawImg =
//                     (Array.isArray(item.images) && item.images[0]) ||
//                     item.image ||
//                     "";
//                   const safeImg = resolveImageSrc(rawImg);

//                   return (
//                     <div
//                       key={`${item.id}-${item.selectedSize ?? ""}-${item.selectedColor ?? ""}-${idx}`}
//                       className="py-3.5 flex items-center justify-between gap-3"
//                     >
//                       <div className="flex items-center gap-3 min-w-0">
//                         <div className="relative w-12 h-12 shrink-0 rounded border border-gray-200/80 bg-gray-50 overflow-hidden flex items-center justify-center">
//                           {safeImg ? (
//                             <Image
//                               src={safeImg}
//                               alt={item.title || "Product"}
//                               fill
//                               sizes="48px"
//                               draggable={false}
//                               className="object-contain p-1 pointer-events-none"
//                             />
//                           ) : (
//                             <span className="text-[10px] text-gray-400">
//                               IMG
//                             </span>
//                           )}
//                         </div>

//                         <div className="min-w-0">
//                           <h3 className="text-xs sm:text-sm font-medium text-gray-800 truncate max-w-[165px] sm:max-w-[200px]">
//                             {item.title}
//                           </h3>
//                           <p className="text-xs text-gray-500 mt-0.5">
//                             Qty : {qty}
//                           </p>
//                         </div>
//                       </div>

//                       <span className="text-xs sm:text-sm font-semibold text-gray-800 shrink-0">
//                         ${lineTotal.toFixed(2)}
//                       </span>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}

//             {/* প্রাইস ব্রেকডাউন */}
//             <div className="mt-3 pt-3 border-t border-gray-200 space-y-2.5 text-xs sm:text-sm">
//               <div className="flex items-center justify-between text-gray-600">
//                 <span>Subtotal</span>
//                 <span className="font-semibold text-gray-800">
//                   ${subtotal.toFixed(2)}
//                 </span>
//               </div>
//               <div className="flex items-center justify-between text-gray-600">
//                 <span>Shipping</span>
//                 <span className="font-semibold text-gray-800">
//                   {shippingFee === 0 ? "Free" : `$${shippingFee.toFixed(2)}`}
//                 </span>
//               </div>
//               <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-sm sm:text-base font-bold text-gray-900">
//                 <span>Total</span>
//                 <span className="text-[#00a878]">${grandTotal.toFixed(2)}</span>
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={handleCheckout}
//               className="w-full h-11 mt-5 rounded bg-[#00a878] hover:bg-[#009268] text-white text-sm font-semibold transition-colors shadow-xs cursor-pointer"
//             >
//               Checkout
//             </button>
//           </aside>
//         </div>
//       </div>

//       {/* Add / Edit Address Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//           <div
//             onClick={() => setIsModalOpen(false)}
//             className="fixed inset-0 bg-slate-950/30 backdrop-blur-[2px]"
//           />

//           <div className="relative z-10 w-full max-w-md bg-white border border-gray-200 rounded-md p-5 sm:p-6 shadow-xl">
//             <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-100">
//               <h3 className="text-base sm:text-lg font-bold text-gray-800">
//                 {editingId ? "Edit Delivery Address" : "Add New Address"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 aria-label="Close modal"
//                 className="p-1 text-gray-500 hover:text-gray-800 rounded cursor-pointer"
//               >
//                 <LuX className="w-5 h-5" />
//               </button>
//             </div>

//             {formError && (
//               <div className="mb-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
//                 {formError}
//               </div>
//             )}

//             <form onSubmit={handleSaveAddress} className="space-y-3.5">
//               <div>
//                 <label
//                   htmlFor="addrLabel"
//                   className="block text-xs font-semibold text-gray-700 mb-1"
//                 >
//                   Address Type
//                 </label>
//                 <select
//                   id="addrLabel"
//                   name="label"
//                   value={formData.label}
//                   onChange={handleFormChange}
//                   className="w-full h-10 px-3 text-sm text-gray-800 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878]"
//                 >
//                   <option value="Home">Home</option>
//                   <option value="Office">Office</option>
//                   <option value="Other">Other</option>
//                 </select>
//               </div>

//               <div>
//                 <label
//                   htmlFor="addrFullName"
//                   className="block text-xs font-semibold text-gray-700 mb-1"
//                 >
//                   Full Name
//                 </label>
//                 <input
//                   id="addrFullName"
//                   name="fullName"
//                   type="text"
//                   placeholder="Enter full name"
//                   value={formData.fullName}
//                   onChange={handleFormChange}
//                   className="w-full h-10 px-3 text-sm text-gray-800 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878]"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="addrLine1"
//                   className="block text-xs font-semibold text-gray-700 mb-1"
//                 >
//                   Street / House Address
//                 </label>
//                 <input
//                   id="addrLine1"
//                   name="addressLine1"
//                   type="text"
//                   placeholder="House no, road, area"
//                   value={formData.addressLine1}
//                   onChange={handleFormChange}
//                   className="w-full h-10 px-3 text-sm text-gray-800 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878]"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="addrLine2"
//                   className="block text-xs font-semibold text-gray-700 mb-1"
//                 >
//                   Landmark / City (Optional)
//                 </label>
//                 <input
//                   id="addrLine2"
//                   name="addressLine2"
//                   type="text"
//                   placeholder="Nearby landmark, city, postal code"
//                   value={formData.addressLine2}
//                   onChange={handleFormChange}
//                   className="w-full h-10 px-3 text-sm text-gray-800 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878]"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="addrPhone"
//                   className="block text-xs font-semibold text-gray-700 mb-1"
//                 >
//                   Phone Number
//                 </label>
//                 <input
//                   id="addrPhone"
//                   name="phone"
//                   type="tel"
//                   placeholder="+8801XXXXXXXXX"
//                   value={formData.phone}
//                   onChange={handleFormChange}
//                   className="w-full h-10 px-3 text-sm text-gray-800 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878]"
//                 />
//               </div>

//               <div className="pt-2 flex items-center justify-end gap-2.5">
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   className="px-4 py-2 rounded border border-gray-200 text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-4 py-2 rounded bg-[#00a878] hover:bg-[#009268] text-xs sm:text-sm font-semibold text-white cursor-pointer"
//                 >
//                   {editingId ? "Update Address" : "Save Address"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </section>
//   )
// }

// export default Checkout








































"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "@/app/store/slices/cartSlice";
import PopupForm from "@/app/components/PopupForm";
import { LuPlus, LuX, LuCheck } from "react-icons/lu";

const FREE_SHIPPING_THRESHOLD = 100;

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const resolveImageSrc = (src) => {
  if (typeof src !== "string" || !src.trim()) return "";
  const trimmed = src.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
};

const INITIAL_ADDRESSES = [
  {
    id: "addr-1",
    label: "Home",
    fullName: "RINKU VERMA",
    addressLine1: "H No 222 Street No 6 Adarsh Mohalla",
    city: "Delhi",
    state: "Delhi",
    pincode: "110001",
    country: "India",
    countryCode: "+91",
    phone: "+91 9873798202",
  },
  {
    id: "addr-2",
    label: "Office",
    fullName: "RINKU VERMA",
    addressLine1: "H No 222 Street No 6 Adarsh Mohalla",
    city: "Delhi",
    state: "Delhi",
    pincode: "110001",
    country: "India",
    countryCode: "+91",
    phone: "+91 9873798202",
  },
];

const Checkout = () => {
  const isClient = useIsClient();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart?.items ?? []);

  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState(
    INITIAL_ADDRESSES[0].id
  );

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [orderMessage, setOrderMessage] = useState("");

  if (!isClient) {
    return (
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
          <div className="lg:col-span-8 h-96 bg-gray-100 rounded-md" />
          <div className="lg:col-span-4 h-80 bg-gray-100 rounded-md" />
        </div>
      </section>
    );
  }

  const subtotal = cartItems.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const qty = Number(item.quantity) || 1;
    return sum + price * qty;
  }, 0);

  const shippingFee =
    cartItems.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 10;
  const grandTotal = subtotal + shippingFee;

  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  const openAddPopup = () => {
    setEditingAddress(null);
    setIsPopupOpen(true);
  };

  const openEditPopup = (e, addr) => {
    e.stopPropagation();
    setEditingAddress(addr);
    setIsPopupOpen(true);
  };

  const handleSaveAddress = (savedAddr) => {
    const exists = addresses.some((item) => item.id === savedAddr.id);
    if (exists) {
      setAddresses((prev) =>
        prev.map((item) => (item.id === savedAddr.id ? savedAddr : item))
      );
    } else {
      setAddresses((prev) => [savedAddr, ...prev]);
    }
    setSelectedAddressId(savedAddr.id);
    setIsPopupOpen(false);
    setEditingAddress(null);
  };

  const handleCheckout = () => {
    if (!selectedAddress) {
      setOrderMessage("Please select a delivery address first.");
      return;
    }
    if (cartItems.length === 0) {
      setOrderMessage("Your cart is empty.");
      return;
    }

    dispatch(clearCart());
    setOrderMessage(
      `Order placed for ${selectedAddress.fullName} (${selectedAddress.label})!`
    );
  };

  return (
    <section className="min-h-[calc(100vh-140px)] bg-[#f7f9f8] py-7 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        {orderMessage && (
          <div className="mb-5 flex items-center justify-between gap-3 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-800">
            <div className="flex items-center gap-2">
              <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
              <span>{orderMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setOrderMessage("")}
              aria-label="Dismiss message"
              className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
            >
              <LuX className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* বাম পাশ: Select Delivery Address */}
          <div className="lg:col-span-8 bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-gray-100">
              <h1 className="text-lg sm:text-xl font-bold text-gray-800">
                Select Delivery Address
              </h1>

              <button
                type="button"
                onClick={openAddPopup}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[#00a878] text-[#00a878] hover:bg-[#00a878] hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <LuPlus className="w-4 h-4" />
                <span>Add New Address</span>
              </button>
            </div>

            <div className="space-y-4">
              {addresses.map((addr) => {
                const isSelected = addr.id === selectedAddressId;
                const cityStatePin = [addr.city, addr.state, addr.pincode]
                  .filter(Boolean)
                  .join(" ");

                return (
                  <div
                    key={addr.id}
                    role="radio"
                    aria-checked={isSelected}
                    tabIndex={0}
                    onClick={() => setSelectedAddressId(addr.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedAddressId(addr.id);
                      }
                    }}
                    className={`group relative rounded-md border p-4 sm:p-5 transition-all cursor-pointer select-none ${
                      isSelected
                        ? "bg-[#eefaf5] border-[#bfe8d8]"
                        : "bg-[#f5f6f7] border-gray-200/80 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
                        <span
                          className={`mt-0.5 w-4 h-4 shrink-0 rounded-full border flex items-center justify-center transition-colors ${
                            isSelected
                              ? "border-[#00a878] bg-white"
                              : "border-gray-600 bg-transparent"
                          }`}
                        >
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-[#00a878]" />
                          )}
                        </span>

                        <div className="min-w-0 space-y-1">
                          <p className="text-xs font-medium text-gray-500">
                            {addr.label}
                          </p>
                          <p className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wide">
                            {addr.fullName}
                          </p>
                          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                            {addr.addressLine1}
                          </p>
                          {(cityStatePin || addr.country) && (
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                              {[addr.country, cityStatePin]
                                .filter(Boolean)
                                .join(" ")}
                            </p>
                          )}
                          <p className="text-xs sm:text-sm font-medium text-gray-700 pt-0.5">
                            {addr.phone}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => openEditPopup(e, addr)}
                        className="text-xs font-bold uppercase tracking-wider text-[#00a878] hover:text-[#00855e] px-2 py-1 rounded hover:bg-white/70 transition-colors shrink-0 cursor-pointer"
                      >
                        EDIT
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ডান পাশ: Your Order সামারি */}
          <aside className="lg:col-span-4 bg-white border border-gray-200/90 rounded-md p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] lg:sticky lg:top-24">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 pb-4 border-b border-gray-200">
              Your Order
            </h2>

            <div className="flex items-center justify-between text-xs font-bold text-gray-700 py-3 border-b border-gray-200">
              <span>Product</span>
              <span>Subtotal</span>
            </div>

            {cartItems.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-gray-500 mb-3">
                  Your cart is currently empty.
                </p>
                <Link
                  href="/products"
                  className="inline-block text-xs font-semibold text-[#00a878] hover:underline"
                >
                  Browse Products
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 max-h-[360px] overflow-y-auto pr-1">
                {cartItems.map((item, idx) => {
                  const price = Number(item.price) || 0;
                  const qty = Number(item.quantity) || 1;
                  const lineTotal = price * qty;

                  const rawImg =
                    (Array.isArray(item.images) && item.images[0]) ||
                    item.image ||
                    "";
                  const safeImg = resolveImageSrc(rawImg);

                  return (
                    <div
                      key={`${item.id}-${item.selectedSize ?? ""}-${item.selectedColor ?? ""}-${idx}`}
                      className="py-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-12 h-12 shrink-0 rounded border border-gray-200/80 bg-gray-50 overflow-hidden flex items-center justify-center">
                          {safeImg ? (
                            <Image
                              src={safeImg}
                              alt={item.title || "Product"}
                              fill
                              sizes="48px"
                              draggable={false}
                              className="object-contain p-1 pointer-events-none"
                            />
                          ) : (
                            <span className="text-[10px] text-gray-400">
                              IMG
                            </span>
                          )}
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-xs sm:text-sm font-medium text-gray-800 truncate max-w-[165px] sm:max-w-[200px]">
                            {item.title}
                          </h3>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Qty : {qty}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs sm:text-sm font-semibold text-gray-800 shrink-0">
                        ${lineTotal.toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-3 pt-3 border-t border-gray-200 space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-800">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-semibold text-gray-800">
                  {shippingFee === 0 ? "Free" : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-sm sm:text-base font-bold text-gray-900">
                <span>Total</span>
                <span className="text-[#00a878]">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full h-11 mt-5 rounded bg-[#00a878] hover:bg-[#009268] text-white text-sm font-semibold transition-colors shadow-xs cursor-pointer"
            >
              Checkout
            </button>
          </aside>
        </div>
      </div>

      {/* আলাদা PopupForm কম্পোনেন্ট */}
      <PopupForm
        isOpen={isPopupOpen}
        onClose={() => {
          setIsPopupOpen(false);
          setEditingAddress(null);
        }}
        onSave={handleSaveAddress}
        initialAddress={editingAddress}
      />
    </section>
  );
};

export default Checkout;






// "use client";

// import React, { useState } from "react";
// import AccountSidebar from "@/app/components/AccountSidebar";
// import PopupForm from "@/app/components/PopupForm";
// import { LuPlus, LuTrash2, LuCheck, LuX } from "react-icons/lu";

// const INITIAL_ADDRESSES = [
//   {
//     id: "addr-1",
//     label: "Home",
//     fullName: "RINKU VERMA",
//     addressLine1: "H No 222 Street No 6 Adarsh Mohalla",
//     city: "Delhi",
//     state: "Delhi",
//     pincode: "110001",
//     country: "India",
//     countryIso: "IN",
//     countryCode: "+91",
//     phone: "+91 9873798202",
//   },
// ];

// const Address = () => {
//   const [userInfo, setUserInfo] = useState({
//     name: "RINKU VERMA",
//     email: "rinkuv37@gmail.com",
//     avatar: "",
//   });
//   const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
//   const [selectedId, setSelectedId] = useState(INITIAL_ADDRESSES[0]?.id || "");
//   const [isPopupOpen, setIsPopupOpen] = useState(false);
//   const [editingAddress, setEditingAddress] = useState(null);
//   const [feedback, setFeedback] = useState("");

//   const openAddPopup = () => {
//     setEditingAddress(null);
//     setIsPopupOpen(true);
//   };

//   const openEditPopup = (e, addr) => {
//     e.stopPropagation();
//     setEditingAddress(addr);
//     setIsPopupOpen(true);
//   };

//   const handleDeleteAddress = (e, id) => {
//     e.stopPropagation();
//     setAddresses((prev) => {
//       const updated = prev.filter((item) => item.id !== id);
//       if (selectedId === id) {
//         setSelectedId(updated[0]?.id || "");
//       }
//       return updated;
//     });
//     setFeedback("Address removed.");
//   };

//   const handleSaveAddress = (savedAddr) => {
//     const exists = addresses.some((item) => item.id === savedAddr.id);
//     if (exists) {
//       setAddresses((prev) =>
//         prev.map((item) => (item.id === savedAddr.id ? savedAddr : item))
//       );
//       setFeedback("Delivery address updated.");
//     } else {
//       setAddresses((prev) => [savedAddr, ...prev]);
//       setFeedback("New delivery address added.");
//     }
//     setSelectedId(savedAddr.id);
//     setIsPopupOpen(false);
//     setEditingAddress(null);
//   };
//   return (
//     <section className="min-h-[calc(100vh-140px)] bg-[#f7f9f8] py-7 sm:py-10 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-6 items-start">
//         <AccountSidebar
//           user={userInfo}
//           onAvatarChange={(previewUrl) =>
//             setUserInfo((prev) => ({ ...prev, avatar: previewUrl }))
//           }
//         />

//         <div className="flex-1 w-full min-w-0 bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
//           <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-gray-100">
//             <div>
//               <h1 className="text-lg sm:text-xl font-bold text-gray-800">
//                 My Addresses
//               </h1>
//               <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
//                 Manage your saved delivery addresses
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={openAddPopup}
//               className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[#00a878] text-[#00a878] hover:bg-[#00a878] hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
//             >
//               <LuPlus className="w-4 h-4" />
//               <span>Add New Address</span>
//             </button>
//           </div>

//           {feedback && (
//             <div className="mb-4 flex items-center justify-between gap-2 rounded border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-800">
//               <div className="flex items-center gap-2">
//                 <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
//                 <span>{feedback}</span>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setFeedback("")}
//                 aria-label="Dismiss notification"
//                 className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
//               >
//                 <LuX className="w-4 h-4" />
//               </button>
//             </div>
//           )}

//           <div className="space-y-4">
//             {addresses.map((addr) => {
//               const isSelected = addr.id === selectedId;
//               const cityStatePin = [addr.city, addr.state, addr.pincode]
//                 .filter(Boolean)
//                 .join(", ");

//               return (
//                 <div
//                   key={addr.id}
//                   role="radio"
//                   aria-checked={isSelected}
//                   tabIndex={0}
//                   onClick={() => setSelectedId(addr.id)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" || e.key === " ") {
//                       e.preventDefault();
//                       setSelectedId(addr.id);
//                     }
//                   }}
//                   className={`rounded-md border p-4 sm:p-5 transition-all cursor-pointer select-none ${
//                     isSelected
//                       ? "bg-[#eefaf5] border-[#bfe8d8]"
//                       : "bg-[#f8f9fa] border-gray-200/80 hover:border-gray-300"
//                   }`}
//                 >
//                   <div className="flex items-start justify-between gap-3">
//                     <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
//                       <span
//                         className={`mt-0.5 w-4 h-4 shrink-0 rounded-full border flex items-center justify-center transition-colors ${
//                           isSelected
//                             ? "border-[#00a878] bg-white"
//                             : "border-gray-500 bg-transparent"
//                         }`}
//                       >
//                         {isSelected && (
//                           <span className="w-2 h-2 rounded-full bg-[#00a878]" />
//                         )}
//                       </span>

//                       <div className="min-w-0 space-y-1">
//                         <p className="text-xs font-semibold text-gray-600">
//                           {addr.label}
//                         </p>
//                         <p className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wide">
//                           {addr.fullName}
//                         </p>
//                         <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
//                           {addr.addressLine1}
//                         </p>
//                         {(cityStatePin || addr.country) && (
//                           <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
//                             {[cityStatePin, addr.country]
//                               .filter(Boolean)
//                               .join(" - ")}
//                           </p>
//                         )}
//                         <p className="text-xs sm:text-sm font-medium text-gray-700 pt-0.5">
//                           {addr.phone}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex items-center gap-1.5 shrink-0">
//                       <button
//                         type="button"
//                         onClick={(e) => openEditPopup(e, addr)}
//                         className="text-xs font-bold uppercase tracking-wider text-[#00a878] hover:text-[#00855e] px-2 py-1 rounded hover:bg-white/70 transition-colors cursor-pointer"
//                       >
//                         EDIT
//                       </button>
//                       <button
//                         type="button"
//                         onClick={(e) => handleDeleteAddress(e, addr.id)}
//                         aria-label="Delete address"
//                         title="Delete address"
//                         className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors cursor-pointer"
//                       >
//                         <LuTrash2 className="w-4 h-4" />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       <PopupForm
//         isOpen={isPopupOpen}
//         onClose={() => {
//           setIsPopupOpen(false);
//           setEditingAddress(null);
//         }}
//         onSave={handleSaveAddress}
//         initialAddress={editingAddress}
//       />
//     </section>
//   )
// }

// export default Address