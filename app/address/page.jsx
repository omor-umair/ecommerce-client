"use client";

import React, { useState } from "react";
import AccountSidebar from "@/app/components/AccountSidebar";
import PopupForm from "@/app/components/PopupForm";
import { LuPlus, LuTrash2, LuCheck, LuX } from "react-icons/lu";

const INITIAL_ADDRESSES = [
  {
    id: "addr-1",
    label: "Home",
    fullName: "SHARA WILSON",
    addressLine1: "Level 12, 123 George Street",
    city: "Sydney",
    state: "NSW",
    pincode: "2000",
    country: "Australia",
    countryIso: "AU",
    countryCode: "+61",
    phone: "+61 412 345 678",
  },
];
const Address = () => {
    const [userInfo, setUserInfo] = useState({
    name: "RINKU VERMA",
    email: "rinkuv37@gmail.com",
    avatar: "",
  });
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [selectedId, setSelectedId] = useState(INITIAL_ADDRESSES[0]?.id || "");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [feedback, setFeedback] = useState("");

  const openAddPopup = () => {
    setEditingAddress(null);
    setIsPopupOpen(true);
  };

  const openEditPopup = (e, addr) => {
    e.stopPropagation();
    setEditingAddress(addr);
    setIsPopupOpen(true);
  };

  const handleDeleteAddress = (e, id) => {
    e.stopPropagation();
    setAddresses((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      if (selectedId === id) {
        setSelectedId(updated[0]?.id || "");
      }
      return updated;
    });
    setFeedback("Address removed.");
  };

  const handleSaveAddress = (savedAddr) => {
    const exists = addresses.some((item) => item.id === savedAddr.id);
    if (exists) {
      setAddresses((prev) =>
        prev.map((item) => (item.id === savedAddr.id ? savedAddr : item))
      );
      setFeedback("Delivery address updated.");
    } else {
      setAddresses((prev) => [savedAddr, ...prev]);
      setFeedback("New delivery address added.");
    }
    setSelectedId(savedAddr.id);
    setIsPopupOpen(false);
    setEditingAddress(null);
  };
  return (
    <section className="min-h-[calc(100vh-140px)] bg-[#f7f9f8] py-7 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-6 items-start">
        <AccountSidebar
          user={userInfo}
          onAvatarChange={(previewUrl) =>
            setUserInfo((prev) => ({ ...prev, avatar: previewUrl }))
          }
        />

        <div className="flex-1 w-full min-w-0 bg-white border border-gray-200/90 rounded-md p-5 sm:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-gray-100">
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-800">
                My Addresses
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                Manage your saved delivery addresses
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
                        className={`mt-0.5 w-4 h-4 shrink-0 rounded-full border flex items-center justify-center transition-colors ${
                          isSelected
                            ? "border-[#00a878] bg-white"
                            : "border-gray-500 bg-transparent"
                        }`}
                      >
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-[#00a878]" />
                        )}
                      </span>

                      <div className="min-w-0 space-y-1">
                        <p className="text-xs font-semibold text-gray-600">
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
                            {[cityStatePin, addr.country]
                              .filter(Boolean)
                              .join(" - ")}
                          </p>
                        )}
                        <p className="text-xs sm:text-sm font-medium text-gray-700 pt-0.5">
                          {addr.phone}
                        </p>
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
        </div>
      </div>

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
  )
}

export default Address