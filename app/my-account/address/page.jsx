// "use client";

// import React, { useState } from "react";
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

// export default function AddressPage() {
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
//     <div className="w-full bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
//       {/* হেডার ও Add New Address বাটন */}
//       <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-gray-100">
//         <div>
//           <h1 className="text-lg sm:text-xl font-bold text-gray-800">
//             My Addresses
//           </h1>
//           <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
//             Manage your saved delivery addresses
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={openAddPopup}
//           className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[#00a878] text-[#00a878] hover:bg-[#00a878] hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
//         >
//           <LuPlus className="w-4 h-4" />
//           <span>Add New Address</span>
//         </button>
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

//       {/* অ্যাড্রেস লিস্ট */}
//       {addresses.length === 0 ? (
//         <div className="border border-dashed border-gray-300 rounded-md py-12 px-4 text-center bg-gray-50/50">
//           <p className="text-sm font-semibold text-gray-700 mb-1">
//             No saved addresses yet
//           </p>
//           <p className="text-xs text-gray-500 mb-4">
//             Click &ldquo;Add New Address&rdquo; to add a delivery location.
//           </p>
//           <button
//             type="button"
//             onClick={openAddPopup}
//             className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#00a878] hover:bg-[#009268] text-white text-xs font-semibold transition-colors cursor-pointer"
//           >
//             <LuPlus className="w-4 h-4" />
//             <span>Add New Address</span>
//           </button>
//         </div>
//       ) : (
//         <div className="space-y-4">
//           {addresses.map((addr) => {
//             const isSelected = addr.id === selectedId;
//             const cityStatePin = [addr.city, addr.state, addr.pincode]
//               .filter(Boolean)
//               .join(", ");

//             return (
//               <div
//                 key={addr.id}
//                 role="radio"
//                 aria-checked={isSelected}
//                 tabIndex={0}
//                 onClick={() => setSelectedId(addr.id)}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     e.preventDefault();
//                     setSelectedId(addr.id);
//                   }
//                 }}
//                 className={`rounded-md border p-4 sm:p-5 transition-all cursor-pointer select-none ${
//                   isSelected
//                     ? "bg-[#eefaf5] border-[#bfe8d8]"
//                     : "bg-[#f8f9fa] border-gray-200/80 hover:border-gray-300"
//                 }`}
//               >
//                 <div className="flex items-start justify-between gap-3">
//                   <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
//                     <span
//                       className={`mt-0.5 w-4 h-4 shrink-0 rounded-full border flex items-center justify-center transition-colors ${
//                         isSelected
//                           ? "border-[#00a878] bg-white"
//                           : "border-gray-500 bg-transparent"
//                       }`}
//                     >
//                       {isSelected && (
//                         <span className="w-2 h-2 rounded-full bg-[#00a878]" />
//                       )}
//                     </span>

//                     <div className="min-w-0 space-y-1">
//                       <div className="flex items-center gap-2">
//                         <span className="text-xs font-semibold text-gray-600">
//                           {addr.label}
//                         </span>
//                         {isSelected && (
//                           <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-[#00855e]">
//                             Default
//                           </span>
//                         )}
//                       </div>

//                       <p className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wide">
//                         {addr.fullName}
//                       </p>
//                       <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
//                         {addr.addressLine1}
//                       </p>
//                       {(cityStatePin || addr.country) && (
//                         <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
//                           {[cityStatePin, addr.country]
//                             .filter(Boolean)
//                             .join(" - ")}
//                         </p>
//                       )}
//                       <p className="text-xs sm:text-sm font-medium text-gray-700 pt-0.5">
//                         {addr.phone}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-1.5 shrink-0">
//                     <button
//                       type="button"
//                       onClick={(e) => openEditPopup(e, addr)}
//                       className="text-xs font-bold uppercase tracking-wider text-[#00a878] hover:text-[#00855e] px-2 py-1 rounded hover:bg-white/70 transition-colors cursor-pointer"
//                     >
//                       EDIT
//                     </button>
//                     <button
//                       type="button"
//                       onClick={(e) => handleDeleteAddress(e, addr.id)}
//                       aria-label="Delete address"
//                       title="Delete address"
//                       className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors cursor-pointer"
//                     >
//                       <LuTrash2 className="w-4 h-4" />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}

//       <PopupForm
//         isOpen={isPopupOpen}
//         onClose={() => {
//           setIsPopupOpen(false);
//           setEditingAddress(null);
//         }}
//         onSave={handleSaveAddress}
//         initialAddress={editingAddress}
//       />
//     </div>
//   );
// }


















"use client";

import React, { useEffect, useState } from "react";
import PopupForm from "@/app/components/PopupForm";
import {
  LuPlus,
  LuTrash2,
  LuCheck,
  LuX,
  LuPhone,
  LuFileText,
} from "react-icons/lu";

/* ============================================================================
 * Mock Database & API Adapter Layer
 * Replace these functions with real database / API calls when ready.
 * ============================================================================ */
const MOCK_ADDRESS_DB = {
  addresses: [
    {
      id: "addr-1",
      label: "Home",
      fullName: "Shara Wilson",
      addressLine1: "42 George Street",
      addressLine2: "Apt 4B, Near Central Park",
      city: "Sydney",
      state: "NSW",
      pincode: "2000",
      country: "Australia",
      countryIso: "AU",
      countryCode: "+61",
      phone: "+61 412-345-678",
      deliveryNote: "Leave parcel at front reception if no answer.",
      isDefault: true,
    },
    {
      id: "addr-2",
      label: "Office",
      fullName: "Shara Wilson",
      addressLine1: "180 Collins Street",
      addressLine2: "Level 12, Suite 1204",
      city: "Melbourne",
      state: "VIC",
      pincode: "3000",
      country: "Australia",
      countryIso: "AU",
      countryCode: "+61",
      phone: "+61 412-345-678",
      deliveryNote: "Office hours: Mon-Fri, 9:00 AM - 5:30 PM.",
      isDefault: false,
    },
  ],
};

async function fetchAddressesFromDb() {
  // Replace with: const res = await fetch('/api/user/addresses'); return await res.json();
  await new Promise((resolve) => setTimeout(resolve, 150));
  return [...MOCK_ADDRESS_DB.addresses];
}

async function upsertAddressInDb(addr) {
  // Replace with: await fetch('/api/user/addresses', { method: 'POST', body: JSON.stringify(addr) });
  await new Promise((resolve) => setTimeout(resolve, 200));

  let list = [...MOCK_ADDRESS_DB.addresses];
  if (addr.isDefault) {
    list = list.map((item) => ({ ...item, isDefault: false }));
  }

  const exists = list.some((item) => item.id === addr.id);
  list = exists
    ? list.map((item) => (item.id === addr.id ? addr : item))
    : [addr, ...list];

  if (!list.some((item) => item.isDefault) && list.length > 0) {
    list[0] = { ...list[0], isDefault: true };
  }

  MOCK_ADDRESS_DB.addresses = list;
  return list;
}

async function deleteAddressFromDb(id) {
  // Replace with: await fetch(`/api/user/addresses/${id}`, { method: 'DELETE' });
  await new Promise((resolve) => setTimeout(resolve, 150));

  let list = MOCK_ADDRESS_DB.addresses.filter((item) => item.id !== id);
  if (list.length > 0 && !list.some((item) => item.isDefault)) {
    list[0] = { ...list[0], isDefault: true };
  }

  MOCK_ADDRESS_DB.addresses = list;
  return list;
}

export default function AddressPage() {
  const [addresses, setAddresses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedId, setSelectedId] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      const data = await fetchAddressesFromDb();
      if (!active) return;
      setAddresses(data);
      const defaultAddr = data.find((a) => a.isDefault) || data[0];
      setSelectedId(defaultAddr?.id || "");
      setIsLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  const openAddPopup = () => {
    setEditingAddress(null);
    setIsPopupOpen(true);
  };

  const openEditPopup = (e, addr) => {
    e.stopPropagation();
    setEditingAddress(addr);
    setIsPopupOpen(true);
  };

  const handleDeleteAddress = async (e, id) => {
    e.stopPropagation();
    const updated = await deleteAddressFromDb(id);
    setAddresses(updated);
    if (selectedId === id) {
      const nextDefault = updated.find((item) => item.isDefault) || updated[0];
      setSelectedId(nextDefault?.id || "");
    }
    setFeedback("Address removed.");
  };

  const handleSaveAddress = async (savedAddr) => {
    const exists = addresses.some((item) => item.id === savedAddr.id);
    const updated = await upsertAddressInDb(savedAddr);
    setAddresses(updated);
    setSelectedId(savedAddr.id);
    setIsPopupOpen(false);
    setEditingAddress(null);
    setFeedback(
      exists ? "Delivery address updated." : "New delivery address added."
    );
  };

  return (
    <div className="w-full bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-gray-100">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-gray-800">
            My Addresses
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Manage your saved delivery addresses and contact details
          </p>
        </div>

        <button
          type="button"
          onClick={openAddPopup}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[#00a878] text-[#00a878] hover:bg-[#00a878] hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          <LuPlus className="w-4 h-4" />
          <span>Add New Address</span>
        </button>
      </div>

      {feedback && (
        <div className="mb-4 flex items-center justify-between gap-2 rounded border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-800">
          <div className="flex items-center gap-2">
            <LuCheck className="w-4 h-4 shrink-0 text-[#00a878]" />
            <span>{feedback}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback("")}
            aria-label="Dismiss notification"
            className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
          >
            <LuX className="w-4 h-4" />
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="space-y-4 animate-pulse">
          <div className="h-32 rounded-md bg-gray-100" />
          <div className="h-32 rounded-md bg-gray-100" />
        </div>
      ) : addresses.length === 0 ? (
        <div className="border border-dashed border-gray-300 rounded-md py-12 px-4 text-center bg-gray-50/50">
          <p className="text-sm font-semibold text-gray-700 mb-1">
            No saved addresses yet
          </p>
          <p className="text-xs text-gray-500 mb-4">
            Click &ldquo;Add New Address&rdquo; to add a delivery location.
          </p>
          <button
            type="button"
            onClick={openAddPopup}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#00a878] hover:bg-[#009268] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <LuPlus className="w-4 h-4" />
            <span>Add New Address</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {addresses.map((addr) => {
            const isSelected = addr.id === selectedId;
            const cityStatePin = [addr.city, addr.state, addr.pincode]
              .filter(Boolean)
              .join(", ");

            return (
              <div
                key={addr.id}
                role="radio"
                aria-checked={isSelected}
                tabIndex={0}
                onClick={() => setSelectedId(addr.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(addr.id);
                  }
                }}
                className={`rounded-md border p-4 sm:p-5 transition-all cursor-pointer select-none ${
                  isSelected
                    ? "bg-[#eefaf5] border-[#bfe8d8]"
                    : "bg-[#f8f9fa] border-gray-200/80 hover:border-gray-300"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
                    <span
                      className={`mt-1 w-4 h-4 shrink-0 rounded-full border flex items-center justify-center transition-colors ${
                        isSelected
                          ? "border-[#00a878] bg-white"
                          : "border-gray-500 bg-transparent"
                      }`}
                    >
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-[#00a878]" />
                      )}
                    </span>

                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white border border-gray-200 text-gray-700">
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-[#00855e]">
                            Default
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm font-bold text-gray-800 uppercase tracking-wide">
                        {addr.fullName}
                      </p>

                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {addr.addressLine1}
                      </p>

                      {addr.addressLine2 && (
                        <p className="text-xs text-gray-500 leading-relaxed">
                          {addr.addressLine2}
                        </p>
                      )}

                      {(cityStatePin || addr.country) && (
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                          {[cityStatePin, addr.country]
                            .filter(Boolean)
                            .join(" - ")}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs sm:text-sm text-gray-700">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <LuPhone className="w-3.5 h-3.5 text-gray-500" />
                          <span>{addr.phone}</span>
                        </span>

                        {addr.deliveryNote && (
                          <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                            <LuFileText className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                            <span>{addr.deliveryNote}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => openEditPopup(e, addr)}
                      className="text-xs font-bold uppercase tracking-wider text-[#00a878] hover:text-[#00855e] px-2 py-1 rounded hover:bg-white/70 transition-colors cursor-pointer"
                    >
                      EDIT
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteAddress(e, addr.id)}
                      aria-label="Delete address"
                      title="Delete address"
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors cursor-pointer"
                    >
                      <LuTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <PopupForm
        isOpen={isPopupOpen}
        onClose={() => {
          setIsPopupOpen(false);
          setEditingAddress(null);
        }}
        onSave={handleSaveAddress}
        initialAddress={editingAddress}
      />
    </div>
  );
}


