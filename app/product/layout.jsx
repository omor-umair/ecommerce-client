import React from "react";

export const metadata = {
  title: "Product Details | BoroBazar",
  description: "Explore detailed product specifications, pricing, stock availability, and reviews.",
};

export default function ProductLayout({ children }) {
  return (
    <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 bg-white min-h-[70vh]">
      {children}
    </section>
  );
}