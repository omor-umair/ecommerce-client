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
//   {
//     id: "addr-2",
//     label: "Office",
//     fullName: "RINKU VERMA",
//     addressLine1: "House 12 Road 5 Dhanmondi",
//     city: "Dhaka",
//     state: "Dhaka",
//     pincode: "1205",
//     country: "Bangladesh",
//     countryIso: "BD",
//     countryCode: "+880",
//     phone: "+880 1712345678",
//   },
// ];

// export default function AddressManager() {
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
//     <div className="bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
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


// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import { allCountries } from "country-telephone-data";
// import * as Flags from "country-flag-icons/react/3x2";
// import { LuX } from "react-icons/lu";

// const CountryFlag = ({
//   iso2 = "",
//   className = "w-5 h-3.5 rounded-[2px] object-cover shrink-0",
// }) => {
//   const code = String(iso2 || "").trim().toUpperCase();
//   const FlagComponent = Flags[code];

//   if (!FlagComponent) {
//     return (
//       <span className="text-[11px] font-bold text-gray-500 px-0.5 select-none">
//         {code || "🌐"}
//       </span>
//     );
//   }

//   return <FlagComponent title={code} className={className} />;
// };

// const COUNTRY_CODES = allCountries
//   .map((c) => {
//     const iso2 = String(c.iso2 || "").toUpperCase();
//     const dial = `+${String(c.dialCode || "").replace(/^\+/, "")}`;
//     return {
//       iso2,
//       dial,
//       name: c.name || iso2,
//     };
//   })
//   .filter((c) => c.iso2 && c.dial !== "+");

// const DEFAULT_COUNTRY =
//   COUNTRY_CODES.find((c) => c.iso2 === "US") || COUNTRY_CODES[0];

// const EMPTY_FORM = {
//   label: "Home",
//   fullName: "",
//   addressLine1: "",
//   city: "",
//   state: "",
//   pincode: "",
//   country: "",
//   countryIso: DEFAULT_COUNTRY?.iso2 || "US",
//   phone: "",
// };

// const parsePhoneAndCountry = (rawPhone = "", fallbackIso = "US") => {
//   const cleaned = String(rawPhone || "").trim();
//   const fallbackObj =
//     COUNTRY_CODES.find((c) => c.iso2 === fallbackIso) || DEFAULT_COUNTRY;

//   if (!cleaned) {
//     return {
//       countryIso: fallbackObj?.iso2 || "US",
//       dial: fallbackObj?.dial || "+1",
//       phone: "",
//     };
//   }

//   const sortedByDialLength = [...COUNTRY_CODES].sort(
//     (a, b) => b.dial.length - a.dial.length
//   );

//   const matched =
//     sortedByDialLength.find(
//       (c) => c.iso2 === fallbackIso && cleaned.startsWith(c.dial)
//     ) || sortedByDialLength.find((c) => cleaned.startsWith(c.dial));

//   if (matched) {
//     return {
//       countryIso: matched.iso2,
//       dial: matched.dial,
//       phone: cleaned.slice(matched.dial.length).trim(),
//     };
//   }

//   return {
//     countryIso: fallbackObj?.iso2 || "US",
//     dial: fallbackObj?.dial || "+1",
//     phone: cleaned,
//   };
// };

// export default function PopupForm({
//   isOpen,
//   onClose,
//   onSave,
//   initialAddress = null,
// }) {
//   const [formData, setFormData] = useState(EMPTY_FORM);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (!isOpen) return;

//     if (initialAddress) {
//       const parsed = parsePhoneAndCountry(
//         initialAddress.phone,
//         initialAddress.countryIso || "US"
//       );
//       setFormData({
//         label: initialAddress.label || "Home",
//         fullName: initialAddress.fullName || "",
//         addressLine1: initialAddress.addressLine1 || "",
//         city: initialAddress.city || "",
//         state: initialAddress.state || "",
//         pincode: initialAddress.pincode || "",
//         country: initialAddress.country || "",
//         countryIso: parsed.countryIso,
//         phone: parsed.phone,
//       });
//     } else {
//       setFormData(EMPTY_FORM);
//     }
//     setError("");
//   }, [isOpen, initialAddress]);

//   const selectedCountryObj = useMemo(() => {
//     return (
//       COUNTRY_CODES.find((c) => c.iso2 === formData.countryIso) ||
//       DEFAULT_COUNTRY
//     );
//   }, [formData.countryIso]);

//   if (!isOpen) return null;

//   const currentDial = selectedCountryObj?.dial || "+1";

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     if (error) setError("");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!formData.addressLine1.trim()) {
//       setError("Please enter Address Line 1.");
//       return;
//     }
//     if (!formData.city.trim()) {
//       setError("Please enter City.");
//       return;
//     }
//     if (!formData.phone.trim()) {
//       setError("Please enter Phone Number.");
//       return;
//     }

//     const formattedPhone = `${currentDial} ${formData.phone.trim()}`;

//     onSave?.({
//       id: initialAddress?.id || `addr-${Date.now()}`,
//       label: formData.label.trim() || "Home",
//       fullName:
//         formData.fullName.trim() ||
//         initialAddress?.fullName ||
//         "Delivery Recipient",
//       addressLine1: formData.addressLine1.trim(),
//       city: formData.city.trim(),
//       state: formData.state.trim(),
//       pincode: formData.pincode.trim(),
//       country: formData.country.trim(),
//       countryIso: formData.countryIso,
//       countryCode: currentDial,
//       phone: formattedPhone,
//     });
//   };

//   return (
//     <div
//       role="dialog"
//       aria-modal="true"
//       aria-labelledby="popup-address-title"
//       className="fixed inset-0 z-50 flex items-center justify-center p-4"
//     >
//       <div
//         onClick={onClose}
//         className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px]"
//       />

//       <div className="relative z-10 w-full max-w-md max-h-[90vh] overflow-y-auto bg-white border border-gray-200 rounded-md p-5 sm:p-6 shadow-xl">
//         <div className="flex items-center justify-between mb-4">
//           <h2
//             id="popup-address-title"
//             className="text-base sm:text-lg font-semibold text-gray-800"
//           >
//             {initialAddress ? "Edit Delivery Address" : "Add Delivery Address"}
//           </h2>

//           <button
//             type="button"
//             onClick={onClose}
//             aria-label="Close address popup"
//             className="p-1 text-gray-400 hover:text-gray-700 rounded cursor-pointer"
//           >
//             <LuX className="w-5 h-5" />
//           </button>
//         </div>

//         {error && (
//           <div className="mb-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-3" noValidate>
//           {/* Address Line 1 */}
//           <div>
//             <label htmlFor="addressLine1" className="sr-only">
//               Address Line 1
//             </label>
//             <input
//               id="addressLine1"
//               name="addressLine1"
//               type="text"
//               placeholder="Address Line 1"
//               value={formData.addressLine1}
//               onChange={handleChange}
//               className="w-full h-11 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//             />
//           </div>

//           {/* City */}
//           <div>
//             <label htmlFor="city" className="sr-only">
//               City
//             </label>
//             <input
//               id="city"
//               name="city"
//               type="text"
//               placeholder="City"
//               value={formData.city}
//               onChange={handleChange}
//               className="w-full h-11 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//             />
//           </div>

//           {/* State */}
//           <div>
//             <label htmlFor="state" className="sr-only">
//               State
//             </label>
//             <input
//               id="state"
//               name="state"
//               type="text"
//               placeholder="State"
//               value={formData.state}
//               onChange={handleChange}
//               className="w-full h-11 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//             />
//           </div>

//           {/* Pincode */}
//           <div>
//             <label htmlFor="pincode" className="sr-only">
//               Pincode
//             </label>
//             <input
//               id="pincode"
//               name="pincode"
//               type="text"
//               placeholder="Pincode"
//               value={formData.pincode}
//               onChange={handleChange}
//               className="w-full h-11 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//             />
//           </div>

//           {/* Country */}
//           <div>
//             <label htmlFor="country" className="sr-only">
//               Country
//             </label>
//             <input
//               id="country"
//               name="country"
//               type="text"
//               placeholder="Country"
//               value={formData.country}
//               onChange={handleChange}
//               className="w-full h-11 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878] transition-colors"
//             />
//           </div>

//           {/* Country Flag + Country Code + Phone Number */}
//           <div>
//             <label htmlFor="phone" className="sr-only">
//               Phone Number
//             </label>
//             <div className="flex items-center h-11 border border-gray-300 rounded bg-white focus-within:border-[#00a878] transition-colors overflow-hidden">
//               <div className="relative flex items-center h-full px-2.5 bg-gray-50/70 border-r border-gray-300 shrink-0 gap-1.5">
//                 <CountryFlag iso2={selectedCountryObj?.iso2} />
//                 <select
//                   aria-label="Country dialing code"
//                   name="countryIso"
//                   value={formData.countryIso}
//                   onChange={handleChange}
//                   className="max-w-[105px] bg-transparent text-xs font-medium text-gray-700 focus:outline-none cursor-pointer pr-0.5"
//                 >
//                   {COUNTRY_CODES.map((c) => (
//                     <option key={c.iso2} value={c.iso2}>
//                       {c.dial} ({c.iso2})
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <span className="pl-2.5 pr-1 text-sm text-gray-600 select-none shrink-0">
//                 {currentDial}
//               </span>

//               <input
//                 id="phone"
//                 name="phone"
//                 type="tel"
//                 placeholder="Phone number"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 className="w-full h-full pr-3 pl-1 text-sm text-gray-800 placeholder:text-gray-400 bg-transparent focus:outline-none"
//               />
//             </div>
//           </div>

//           {/* Submit & Cancel */}
//           <div className="pt-2 flex items-center justify-end gap-2.5">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-4 py-2 rounded border border-gray-200 text-xs sm:text-sm font-medium text-gray-600 hover:bg-gray-50 cursor-pointer"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-4 py-2 rounded bg-[#00a878] hover:bg-[#009268] text-xs sm:text-sm font-semibold text-white cursor-pointer"
//             >
//               {initialAddress ? "Update Address" : "Save Address"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }






























"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { allCountries } from "country-telephone-data";
import * as Flags from "country-flag-icons/react/3x2";
import { LuX, LuSearch, LuChevronDown } from "react-icons/lu";

const CountryFlag = ({
  iso2 = "",
  className = "w-5 h-3.5 rounded-[2px] object-cover shrink-0",
}) => {
  const code = String(iso2 || "").trim().toUpperCase();
  const FlagComponent = Flags[code];

  if (!FlagComponent) {
    return (
      <span className="text-[11px] font-bold text-gray-500 px-0.5 select-none">
        {code || "🌐"}
      </span>
    );
  }

  return <FlagComponent title={code} className={className} />;
};

const PREFERRED_DEFAULT_ISOS = ["AU", "US", "GB"];

const COUNTRY_CODES = allCountries
  .map((c) => {
    const iso2 = String(c.iso2 || "").toUpperCase();
    const dial = `+${String(c.dialCode || "").replace(/^\+/, "")}`;
    return {
      iso2,
      dial,
      name: c.name || iso2,
    };
  })
  .filter((c) => c.iso2 && c.dial !== "+");

const DEFAULT_COUNTRY =
  COUNTRY_CODES.find((c) => PREFERRED_DEFAULT_ISOS.includes(c.iso2)) ||
  COUNTRY_CODES[0];

const ADDRESS_LABELS = ["Home", "Office", "Other"];

const EMPTY_FORM = {
  label: "Home",
  fullName: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  pincode: "",
  country: "Australia",
  countryIso: DEFAULT_COUNTRY?.iso2 || "AU",
  phone: "",
  deliveryNote: "",
  isDefault: false,
};

const normalizePhoneDigits = (val = "") => String(val || "").replace(/\D/g, "");

const validatePhoneForCountry = (rawPhone = "", countryIso = "AU") => {
  const trimmed = String(rawPhone || "").trim();
  if (!trimmed) {
    return { valid: false, message: "Contact phone number is required." };
  }

  if (!/^[0-9\s\-().]+$/.test(trimmed)) {
    return {
      valid: false,
      message: "Phone number can only contain digits, spaces, or dashes.",
    };
  }

  const digits = normalizePhoneDigits(trimmed);
  if (/^0+$/.test(digits)) {
    return { valid: false, message: "Please enter a valid phone number." };
  }

  const minByCountry = {
    AU: 8,
    US: 10,
    GB: 9,
  };
  const maxByCountry = {
    AU: 10,
    US: 10,
    GB: 11,
  };

  const minLen = minByCountry[countryIso] || 6;
  const maxLen = maxByCountry[countryIso] || 15;

  if (digits.length < minLen || digits.length > maxLen) {
    return {
      valid: false,
      message: `Enter a valid phone number (${minLen}-${maxLen} digits for ${countryIso}).`,
    };
  }

  return { valid: true, message: "" };
};

const parsePhoneAndCountry = (rawPhone = "", fallbackIso = "AU") => {
  const cleaned = String(rawPhone || "").trim();
  const fallbackObj =
    COUNTRY_CODES.find((c) => c.iso2 === fallbackIso) || DEFAULT_COUNTRY;

  if (!cleaned) {
    return {
      countryIso: fallbackObj?.iso2 || "AU",
      dial: fallbackObj?.dial || "+61",
      phone: "",
    };
  }

  const sortedByDialLength = [...COUNTRY_CODES].sort(
    (a, b) => b.dial.length - a.dial.length
  );

  const matched =
    sortedByDialLength.find(
      (c) => c.iso2 === fallbackIso && cleaned.startsWith(c.dial)
    ) || sortedByDialLength.find((c) => cleaned.startsWith(c.dial));

  if (matched) {
    return {
      countryIso: matched.iso2,
      dial: matched.dial,
      phone: cleaned.slice(matched.dial.length).trim(),
    };
  }

  return {
    countryIso: fallbackObj?.iso2 || "AU",
    dial: fallbackObj?.dial || "+61",
    phone: cleaned,
  };
};

const buildNormalizedSnapshot = (data) => ({
  label: String(data.label || "").trim(),
  fullName: String(data.fullName || "").trim(),
  addressLine1: String(data.addressLine1 || "").trim(),
  addressLine2: String(data.addressLine2 || "").trim(),
  city: String(data.city || "").trim(),
  state: String(data.state || "").trim(),
  pincode: String(data.pincode || "").trim(),
  country: String(data.country || "").trim(),
  countryIso: String(data.countryIso || "AU").toUpperCase(),
  phone: normalizePhoneDigits(data.phone),
  deliveryNote: String(data.deliveryNote || "").trim(),
  isDefault: Boolean(data.isDefault),
});

export default function PopupForm({
  isOpen,
  onClose,
  onSave,
  initialAddress = null,
}) {
  const countryDropdownRef = useRef(null);
  const countrySearchRef = useRef(null);

  const isEditMode = Boolean(initialAddress);

  const [initialSnapshot, setInitialSnapshot] = useState(
    buildNormalizedSnapshot(EMPTY_FORM)
  );
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    if (initialAddress) {
      const parsed = parsePhoneAndCountry(
        initialAddress.phone,
        initialAddress.countryIso || DEFAULT_COUNTRY?.iso2 || "AU"
      );
      const loaded = {
        label: initialAddress.label || "Home",
        fullName: initialAddress.fullName || "",
        addressLine1: initialAddress.addressLine1 || "",
        addressLine2: initialAddress.addressLine2 || "",
        city: initialAddress.city || "",
        state: initialAddress.state || "",
        pincode: initialAddress.pincode || "",
        country: initialAddress.country || "Australia",
        countryIso: parsed.countryIso,
        phone: parsed.phone,
        deliveryNote: initialAddress.deliveryNote || "",
        isDefault: Boolean(initialAddress.isDefault),
      };
      setFormData(loaded);
      setInitialSnapshot(buildNormalizedSnapshot(loaded));
    } else {
      setFormData(EMPTY_FORM);
      setInitialSnapshot(buildNormalizedSnapshot(EMPTY_FORM));
    }
    setError("");
    setIsCountryOpen(false);
    setCountrySearch("");
  }, [isOpen, initialAddress]);

  useEffect(() => {
    if (!isCountryOpen) return;
    const handleOutside = (e) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(e.target)
      ) {
        setIsCountryOpen(false);
        setCountrySearch("");
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isCountryOpen]);

  useEffect(() => {
    if (isCountryOpen) {
      setTimeout(() => countrySearchRef.current?.focus(), 50);
    }
  }, [isCountryOpen]);

  const selectedCountryObj = useMemo(() => {
    return (
      COUNTRY_CODES.find((c) => c.iso2 === formData.countryIso) ||
      DEFAULT_COUNTRY
    );
  }, [formData.countryIso]);

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return COUNTRY_CODES;
    return COUNTRY_CODES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.iso2.toLowerCase().includes(q) ||
        c.dial.toLowerCase().includes(q)
    );
  }, [countrySearch]);

  const hasChanges = useMemo(() => {
    const current = buildNormalizedSnapshot(formData);
    return JSON.stringify(current) !== JSON.stringify(initialSnapshot);
  }, [formData, initialSnapshot]);

  const validationState = useMemo(() => {
    if (!formData.label.trim()) {
      return { isValid: false, message: "Address type is required." };
    }
    if (!formData.fullName.trim()) {
      return { isValid: false, message: "Recipient full name is required." };
    }
    if (!formData.addressLine1.trim()) {
      return { isValid: false, message: "Address Line 1 is required." };
    }
    if (!formData.city.trim()) {
      return { isValid: false, message: "City is required." };
    }
    if (!formData.state.trim()) {
      return { isValid: false, message: "State or province is required." };
    }
    if (!formData.pincode.trim()) {
      return { isValid: false, message: "Postal / Zip code is required." };
    }
    if (!formData.country.trim()) {
      return { isValid: false, message: "Country is required." };
    }

    const phoneCheck = validatePhoneForCountry(
      formData.phone,
      formData.countryIso
    );
    if (!phoneCheck.valid) {
      return { isValid: false, message: phoneCheck.message };
    }

    if (isEditMode && !hasChanges) {
      return {
        isValid: false,
        message: "Modify any field to enable Update Address.",
      };
    }

    return { isValid: true, message: "" };
  }, [formData, isEditMode, hasChanges]);

  if (!isOpen) return null;

  const currentDial = selectedCountryObj?.dial || "+61";
  const canSubmit = validationState.isValid;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error) setError("");
  };

  const handleSelectCountry = (c) => {
    setFormData((prev) => ({
      ...prev,
      countryIso: c.iso2,
      country: prev.country || c.name,
    }));
    setIsCountryOpen(false);
    setCountrySearch("");
    if (error) setError("");
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   if (!canSubmit) {
  //     setError(validationState.message || "Please complete all required fields.");
  //     return;
  //   }

  //   const formattedPhone = `${currentDial} ${formData.phone.trim()}`;

  //   onSave?.({
  //     id: initialAddress?.id || `addr-${Date.now()}`,
  //     label: formData.label.trim(),
  //     fullName: formData.fullName.trim(),
  //     addressLine1: formData.addressLine1.trim(),
  //     addressLine2: formData.addressLine2.trim(),
  //     city: formData.city.trim(),
  //     state: formData.state.trim(),
  //     pincode: formData.pincode.trim(),
  //     country: formData.country.trim(),
  //     countryIso: formData.countryIso,
  //     countryCode: currentDial,
  //     phone: formattedPhone,
  //     deliveryNote: formData.deliveryNote.trim(),
  //     isDefault: Boolean(formData.isDefault),
  //   });
  // };

    const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) {
      setError(validationState.message || "Please complete all required fields.");
      return;
    }

    const formattedPhone = `${currentDial} ${formData.phone.trim()}`;

    onSave?.({
      ...(initialAddress?.id ? { id: initialAddress.id } : {}),
      label: formData.label.trim(),
      fullName: formData.fullName.trim(),
      addressLine1: formData.addressLine1.trim(),
      addressLine2: formData.addressLine2.trim(),
      city: formData.city.trim(),
      state: formData.state.trim(),
      pincode: formData.pincode.trim(),
      country: formData.country.trim(),
      countryIso: formData.countryIso,
      countryCode: currentDial,
      phone: formattedPhone,
      deliveryNote: formData.deliveryNote.trim(),
      isDefault: Boolean(formData.isDefault),
    });
  };
  
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-address-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px]"
      />

      <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white border border-gray-200 rounded-md p-5 sm:p-6 shadow-xl">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-100">
          <h2
            id="popup-address-title"
            className="text-base sm:text-lg font-bold text-gray-800"
          >
            {isEditMode ? "Edit Delivery Address" : "Add Delivery Address"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close address popup"
            className="p-1 text-gray-400 hover:text-gray-700 rounded cursor-pointer"
          >
            <LuX className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mb-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          {/* Address Type Pills */}
          <div>
            <span className="block text-[11px] font-medium text-gray-500 mb-1.5">
              Address Type *
            </span>
            <div className="flex items-center gap-2">
              {ADDRESS_LABELS.map((item) => {
                const active = formData.label === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, label: item }));
                      if (error) setError("");
                    }}
                    className={`px-3 py-1 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#00a878] text-white border-[#00a878]"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:border-[#00a878]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recipient Full Name */}
          <div>
            <label
              htmlFor="fullName"
              className="block text-[11px] font-medium text-gray-500 mb-1"
            >
              Recipient Full Name *
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Recipient Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full h-10 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878] transition-colors"
            />
          </div>

          {/* Address Line 1 */}
          <div>
            <label
              htmlFor="addressLine1"
              className="block text-[11px] font-medium text-gray-500 mb-1"
            >
              Address Line 1 (Street / House) *
            </label>
            <input
              id="addressLine1"
              name="addressLine1"
              type="text"
              placeholder="Street address, house or building number"
              value={formData.addressLine1}
              onChange={handleChange}
              className="w-full h-10 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878] transition-colors"
            />
          </div>

          {/* Address Line 2 */}
          <div>
            <label
              htmlFor="addressLine2"
              className="block text-[11px] font-medium text-gray-500 mb-1"
            >
              Address Line 2 (Apartment / Suite / Landmark)
            </label>
            <input
              id="addressLine2"
              name="addressLine2"
              type="text"
              placeholder="Apartment, suite, unit, or landmark (optional)"
              value={formData.addressLine2}
              onChange={handleChange}
              className="w-full h-10 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878] transition-colors"
            />
          </div>

          {/* City & State */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="city"
                className="block text-[11px] font-medium text-gray-500 mb-1"
              >
                City / Suburb *
              </label>
              <input
                id="city"
                name="city"
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                className="w-full h-10 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="state"
                className="block text-[11px] font-medium text-gray-500 mb-1"
              >
                State / Province *
              </label>
              <input
                id="state"
                name="state"
                type="text"
                placeholder="State or Province"
                value={formData.state}
                onChange={handleChange}
                className="w-full h-10 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878] transition-colors"
              />
            </div>
          </div>

          {/* Postal Code & Country */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="pincode"
                className="block text-[11px] font-medium text-gray-500 mb-1"
              >
                Postal / Zip Code *
              </label>
              <input
                id="pincode"
                name="pincode"
                type="text"
                placeholder="Postal / Zip Code"
                value={formData.pincode}
                onChange={handleChange}
                className="w-full h-10 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="country"
                className="block text-[11px] font-medium text-gray-500 mb-1"
              >
                Country *
              </label>
              <input
                id="country"
                name="country"
                type="text"
                placeholder="Country"
                value={formData.country}
                onChange={handleChange}
                className="w-full h-10 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878] transition-colors"
              />
            </div>
          </div>

          {/* Searchable Country Code + Phone Number */}
          <div className="relative" ref={countryDropdownRef}>
            <label
              htmlFor="phone"
              className="block text-[11px] font-medium text-gray-500 mb-1"
            >
              Contact Phone Number *
            </label>
            <div className="flex items-center h-10 border border-gray-300 rounded bg-white focus-within:border-[#00a878] transition-colors">
              <button
                type="button"
                onClick={() => setIsCountryOpen((prev) => !prev)}
                aria-expanded={isCountryOpen}
                aria-label="Search and select country code"
                className="flex items-center h-full px-2.5 bg-gray-50/80 hover:bg-gray-100 border-r border-gray-300 rounded-l shrink-0 gap-1.5 cursor-pointer transition-colors"
              >
                <CountryFlag iso2={selectedCountryObj?.iso2} />
                <span className="text-xs font-medium text-gray-700 whitespace-nowrap">
                  {currentDial} ({selectedCountryObj?.iso2})
                </span>
                <LuChevronDown className="w-3.5 h-3.5 text-gray-500" />
              </button>

              <span className="pl-2.5 pr-1 text-xs sm:text-sm text-gray-600 select-none shrink-0">
                {currentDial}
              </span>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Phone number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full h-full pr-3 pl-1 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 bg-transparent rounded-r focus:outline-none"
              />
            </div>

            {isCountryOpen && (
              <div className="absolute left-0 top-11 z-30 w-72 sm:w-80 bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden">
                <div className="p-2 border-b border-gray-100 bg-gray-50/70">
                  <div className="relative flex items-center">
                    <LuSearch className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 pointer-events-none" />
                    <input
                      ref={countrySearchRef}
                      type="text"
                      value={countrySearch}
                      onChange={(e) => setCountrySearch(e.target.value)}
                      placeholder="Search country, code or +dial..."
                      className="w-full h-8 pl-8 pr-2.5 text-xs text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded focus:outline-none focus:border-[#00a878]"
                    />
                  </div>
                </div>

                <ul className="max-h-48 overflow-y-auto divide-y divide-gray-50">
                  {filteredCountries.length === 0 ? (
                    <li className="py-4 text-center text-xs text-gray-500">
                      No country found
                    </li>
                  ) : (
                    filteredCountries.map((c) => {
                      const active = c.iso2 === formData.countryIso;
                      return (
                        <li key={c.iso2}>
                          <button
                            type="button"
                            onClick={() => handleSelectCountry(c)}
                            className={`w-full px-3 py-2 flex items-center justify-between gap-2 text-left text-xs transition-colors cursor-pointer ${
                              active
                                ? "bg-emerald-50 text-[#00855e] font-semibold"
                                : "text-gray-700 hover:bg-gray-50"
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <CountryFlag iso2={c.iso2} />
                              <span className="truncate">{c.name}</span>
                            </span>
                            <span className="text-[11px] font-medium text-gray-500 shrink-0">
                              {c.dial} ({c.iso2})
                            </span>
                          </button>
                        </li>
                      );
                    })
                  )}
                </ul>
              </div>
            )}
          </div>

          {/* Delivery Instructions */}
          <div>
            <label
              htmlFor="deliveryNote"
              className="block text-[11px] font-medium text-gray-500 mb-1"
            >
              Delivery Instructions (Optional)
            </label>
            <input
              id="deliveryNote"
              name="deliveryNote"
              type="text"
              placeholder="Gate code, safe drop spot, or delivery instructions"
              value={formData.deliveryNote}
              onChange={handleChange}
              className="w-full h-10 px-3.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878] transition-colors"
            />
          </div>

          {/* Set as Default */}
          <label className="flex items-center gap-2 pt-1 cursor-pointer select-none">
            <input
              type="checkbox"
              name="isDefault"
              checked={formData.isDefault}
              onChange={handleChange}
              className="w-4 h-4 rounded border-gray-300 text-[#00a878] focus:ring-[#00a878] cursor-pointer"
            />
            <span className="text-xs font-medium text-gray-700">
              Set as default delivery address
            </span>
          </label>

          {/* Actions & Validation Status */}
          <div className="pt-3 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 border-t border-gray-100">
            {!canSubmit && validationState.message ? (
              <span
                role="status"
                className="text-[11px] font-medium text-red-600 leading-snug"
              >
                {validationState.message}
              </span>
            ) : (
              <span />
            )}

            <div className="flex items-center justify-end gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded border border-gray-200 text-xs sm:text-sm font-medium text-gray-600 hover:bg-gray-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!canSubmit}
                className="px-4 py-2 rounded bg-[#00a878] hover:bg-[#009268] disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                {isEditMode ? "Update Address" : "Save Address"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}