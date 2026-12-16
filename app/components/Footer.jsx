// 'use client'; // এটি যুক্ত করা হলো

// import React from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { 
//   FiTruck, 
//   FiRefreshCw, 
//   FiLock, 
//   FiGift, 
//   FiPhoneCall, 
//   FiMapPin, 
//   FiMail, 
//   FiFacebook, 
//   FiInstagram, 
//   FiTwitter, 
//   FiYoutube 
// } from 'react-icons/fi';
// import { FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcAmex } from 'react-icons/fa';

// const Footer = () => {
//   return (
//     <footer className="bg-[#f8f9fa] text-gray-600 pt-10 border-t border-gray-200">
//       {/* Top Features Section */}
//       <div className="container mx-auto px-4 lg:px-8 mb-12">
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
//           {/* Feature 1 */}
//           <div className="flex flex-col items-center gap-2">
//             <FiTruck className="text-3xl text-gray-800" />
//             <h3 className="font-semibold text-gray-800 text-sm md:text-base">Free Shipping</h3>
//             <p className="text-xs text-gray-500">For all Orders Over $100</p>
//           </div>
//           {/* Feature 2 */}
//           <div className="flex flex-col items-center gap-2">
//             <FiRefreshCw className="text-3xl text-gray-800" />
//             <h3 className="font-semibold text-gray-800 text-sm md:text-base">30 Days Returns</h3>
//             <p className="text-xs text-gray-500">For an Exchange Product</p>
//           </div>
//           {/* Feature 3 */}
//           <div className="flex flex-col items-center gap-2">
//             <FiLock className="text-3xl text-gray-800" />
//             <h3 className="font-semibold text-gray-800 text-sm md:text-base">Secured Payment</h3>
//             <p className="text-xs text-gray-500">Payment Cards Accepted</p>
//           </div>
//           {/* Feature 4 */}
//           <div className="flex flex-col items-center gap-2">
//             <FiGift className="text-3xl text-gray-800" />
//             <h3 className="font-semibold text-gray-800 text-sm md:text-base">Special Gifts</h3>
//             <p className="text-xs text-gray-500">Our First Product Order</p>
//           </div>
//           {/* Feature 5 */}
//           <div className="flex flex-col items-center gap-2 col-span-2 md:col-span-1">
//             <FiPhoneCall className="text-3xl text-gray-800" />
//             <h3 className="font-semibold text-gray-800 text-sm md:text-base">Support 24/7</h3>
//             <p className="text-xs text-gray-500">Contact Us Anytime</p>
//           </div>
//         </div>
//       </div>

//       <div className="border-t border-gray-200"></div>

//       {/* Main Footer Content */}
//       <div className="container mx-auto px-4 lg:px-8 py-10">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
//           {/* Column 1: Contact us */}
//           <div className="flex flex-col gap-3">
//             <h4 className="text-lg font-bold text-gray-800 mb-2">Contact us</h4>
//             <p className="text-sm leading-relaxed">
//               Clasixyhop- Mega Super Store<br />
//               507-Union Trade Centre France
//             </p>
//             <div className="flex flex-col gap-2 mt-2">
//               <a href="mailto:sales@yourcompany.com" className="flex items-center gap-2 text-sm hover:text-[#00b894] transition">
//                 <FiMail /> sales@yourcompany.com
//               </a>
//               <a href="tel:+919876543210" className="flex items-center gap-2 text-lg font-bold text-[#00b894] mt-2 hover:underline">
//                 (+91) 9876-543-210
//               </a>
//             </div>
//             <div className="mt-4 bg-white p-3 rounded-md border border-gray-200 inline-flex items-center gap-3 w-fit shadow-sm">
//               <div className="bg-[#00b894] p-2 rounded-full text-white">
//                 <FiPhoneCall />
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500">Online Chat</p>
//                 <p className="text-sm font-semibold text-gray-800">Get Expert Help</p>
//               </div>
//             </div>
//           </div>

//           {/* Column 2: Products */}
//           <div>
//             <h4 className="text-lg font-bold text-gray-800 mb-4">Products</h4>
//             <ul className="flex flex-col gap-2 text-sm">
//               <li><Link href="#" className="hover:text-[#00b894] transition">Prices drop</Link></li>
//               <li><Link href="#" className="hover:text-[#00b894] transition">New products</Link></li>
//               <li><Link href="#" className="hover:text-[#00b894] transition">Best sales</Link></li>
//               <li><Link href="#" className="hover:text-[#00b894] transition">Contact us</Link></li>
//               <li><Link href="#" className="hover:text-[#00b894] transition">Sitemap</Link></li>
//               <li><Link href="#" className="hover:text-[#00b894] transition">Stores</Link></li>
//             </ul>
//           </div>

//           {/* Column 3: Our company */}
//           <div>
//             <h4 className="text-lg font-bold text-gray-800 mb-4">Our company</h4>
//             <ul className="flex flex-col gap-2 text-sm">
//               <li><Link href="#" className="hover:text-[#00b894] transition">Delivery</Link></li>
//               <li><Link href="#" className="hover:text-[#00b894] transition">Legal Notice</Link></li>
//               <li><Link href="#" className="hover:text-[#00b894] transition">Terms and conditions of use</Link></li>
//               <li><Link href="#" className="hover:text-[#00b894] transition">About us</Link></li>
//               <li><Link href="#" className="hover:text-[#00b894] transition">Secure payment</Link></li>
//               <li><Link href="#" className="hover:text-[#00b894] transition">Login</Link></li>
//             </ul>
//           </div>

//           {/* Column 4: Newsletter */}
//           <div>
//             <h4 className="text-lg font-bold text-gray-800 mb-4">Subscribe to newsletter</h4>
//             <p className="text-sm mb-4 leading-relaxed">
//               Subscribe to our latest newsletter to get news about special discounts.
//             </p>
//             <form className="flex flex-col gap-3">
//               <input 
//                 type="email" 
//                 placeholder="Your Email Address" 
//                 className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-[#00b894] text-sm"
//                 required
//               />
//               <button 
//                 type="submit" 
//                 className="bg-[#00b894] text-white font-semibold py-2 rounded-md hover:bg-[#009e7f] transition duration-300"
//               >
//                 SUBSCRIBE
//               </button>
//             </form>
//             <div className="flex items-start gap-2 mt-4 text-xs">
//               <input type="checkbox" id="terms" className="mt-1" required />
//               <label htmlFor="terms">I agree to the terms and conditions and the privacy policy</label>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="border-t border-gray-200"></div>

//       {/* Bottom Bar */}
//       <div className="container mx-auto px-4 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
//         <div className="flex items-center gap-4">
//           <Link href="#" className="text-gray-800 hover:text-[#00b894] text-lg"><FiFacebook /></Link>
//           <Link href="#" className="text-gray-800 hover:text-[#00b894] text-lg"><FiInstagram /></Link>
//           <Link href="#" className="text-gray-800 hover:text-[#00b894] text-lg"><FiTwitter /></Link>
//           <Link href="#" className="text-gray-800 hover:text-[#00b894] text-lg"><FiYoutube /></Link>
//         </div>
        
//         <p className="text-sm text-gray-500">
//           © 2024 - Ecommerce Template
//         </p>

//         <div className="flex items-center gap-2">
//           <FaCcVisa className="text-3xl text-[#1a1f71]" />
//           <FaCcMastercard className="text-3xl text-[#eb001f]" />
//           <FaCcPaypal className="text-3xl text-[#00457c]" />
//           <FaCcAmex className="text-3xl text-[#2e77bc]" />
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
















// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import {
//   LuTruck,
//   LuRotateCcw,
//   LuWallet,
//   LuGift,
//   LuHeadphones,
// } from "react-icons/lu";
// import { BsChatDots } from "react-icons/bs";
// import {
//   FaFacebookF,
//   FaYoutube,
//   FaPinterestP,
//   FaInstagram,
// } from "react-icons/fa";
// import { FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcAmex } from 'react-icons/fa';

// import {
//   SiVisa,
//   SiMastercard,
//   SiAmericanexpress,
//   SiPaypal,
// } from "react-icons/si";

// const FEATURES = [
//   {
//     id: "shipping",
//     title: "Free Shipping",
//     subtitle: "For all Orders Over $100",
//     icon: <LuTruck className="w-9 h-9" />,
//   },
//   {
//     id: "returns",
//     title: "30 Days Returns",
//     subtitle: "For an Exchange Product",
//     icon: <LuRotateCcw className="w-9 h-9" />,
//   },
//   {
//     id: "payment",
//     title: "Secured Payment",
//     subtitle: "Payment Cards Accepted",
//     icon: <LuWallet className="w-9 h-9" />,
//   },
//   {
//     id: "gifts",
//     title: "Special Gifts",
//     subtitle: "Our First Product Order",
//     icon: <LuGift className="w-9 h-9" />,
//   },
//   {
//     id: "support",
//     title: "Support 24/7",
//     subtitle: "Contact us Anytime",
//     icon: <LuHeadphones className="w-9 h-9" />,
//   },
// ];

// const PRODUCT_LINKS = [
//   { label: "Prices drop", href: "/prices-drop" },
//   { label: "New products", href: "/new-products" },
//   { label: "Best sales", href: "/best-sales" },
//   { label: "Contact us", href: "/contact" },
//   { label: "Sitemap", href: "/sitemap" },
//   { label: "Stores", href: "/stores" },
// ];

// const COMPANY_LINKS = [
//   { label: "Delivery", href: "/delivery" },
//   { label: "Legal Notice", href: "/legal-notice" },
//   { label: "Terms and conditions of use", href: "/terms" },
//   { label: "About us", href: "/about" },
//   { label: "Secure payment", href: "/secure-payment" },
//   { label: "Login", href: "/login" },
// ];

// export default function Footer() {
//   const [email, setEmail] = useState("");
//   const [agreed, setAgreed] = useState(false);
//   const [statusMessage, setStatusMessage] = useState(null);

//   const handleSubscribe = (e) => {
//     e.preventDefault();
//     setStatusMessage(null);

//     const trimmedEmail = email.trim();
//     const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

//     if (!isValidEmail) {
//       setStatusMessage({
//         type: "error",
//         text: "Please enter a valid email address.",
//       });
//       return;
//     }

//     if (!agreed) {
//       setStatusMessage({
//         type: "error",
//         text: "Please agree to the terms and conditions and privacy policy.",
//       });
//       return;
//     }

//     setStatusMessage({
//       type: "success",
//       text: "Subscribed successfully to our newsletter!",
//     });
//     setEmail("");
//     setAgreed(false);
//   };

//   return (
//     <footer className="w-full bg-white text-gray-700 border-t border-gray-200">
//       {/* Top Features Strip */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
//           {FEATURES.map((item) => (
//             <div
//               key={item.id}
//               className="flex flex-col items-center justify-center gap-2.5"
//             >
//               <div className="text-gray-800">{item.icon}</div>
//               <h3 className="text-sm sm:text-[15px] font-semibold text-gray-800">
//                 {item.title}
//               </h3>
//               <p className="text-xs text-gray-500">{item.subtitle}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Divider */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <hr className="border-gray-200" />
//       </div>

//       {/* Main Footer Columns */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
//           {/* Column 1: Contact us */}
//           <div className="lg:col-span-3 space-y-4">
//             <h2 className="text-base font-semibold text-gray-800">
//               Contact us
//             </h2>

//             <div className="text-xs leading-relaxed text-gray-500 space-y-0.5">
//               <p>Classyshop - Mega Super Store</p>
//               <p>507-Union Trade Centre France</p>
//             </div>

//             <p className="text-xs text-gray-600 break-all">
//               sales@yourcompany.com
//             </p>

//             <a
//               href="tel:+919876543210"
//               className="inline-block text-lg sm:text-xl font-bold text-[#00a878] hover:opacity-90 transition-opacity"
//             >
//               (+91) 9876-543-210
//             </a>

//             <div className="pt-2 flex items-center gap-3">
//               <BsChatDots className="w-8 h-8 text-[#00a878] shrink-0" />
//               <div className="text-xs leading-snug">
//                 <p className="font-semibold text-gray-800">Online Chat</p>
//                 <p className="font-semibold text-gray-800">Get Expert Help</p>
//               </div>
//             </div>
//           </div>
          

//           {/* Column 2: Products */}
//           <div className="lg:col-span-2">
//             <h2 className="text-base font-semibold text-gray-800 mb-4">
//               Products
//             </h2>
//             <ul className="space-y-2.5 text-xs sm:text-[13px] text-gray-500">
//               {PRODUCT_LINKS.map((link) => (
//                 <li key={link.label}>
//                   <Link
//                     href={link.href}
//                     className="hover:text-[#00a878] transition-colors"
//                   >
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Column 3: Our company */}
//           <div className="lg:col-span-3">
//             <h2 className="text-base font-semibold text-gray-800 mb-4">
//               Our company
//             </h2>
//             <ul className="space-y-2.5 text-xs sm:text-[13px] text-gray-500">
//               {COMPANY_LINKS.map((link) => (
//                 <li key={link.label}>
//                   <Link
//                     href={link.href}
//                     className="hover:text-[#00a878] transition-colors"
//                   >
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Column 4: Subscribe to newsletter */}
//           <div className="lg:col-span-4">
//             <h2 className="text-base font-semibold text-gray-800 mb-3">
//               Subscribe to newsletter
//             </h2>
//             <p className="text-xs text-gray-500 mb-5 leading-relaxed">
//               Subscribe to our latest newsletter to get news about special
//               discounts.
//             </p>

//             <form onSubmit={handleSubscribe} noValidate className="space-y-3.5">
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="Your Email Address"
//                 aria-label="Your Email Address"
//                 className="w-full h-11 px-3.5 text-xs sm:text-sm bg-white text-gray-800 placeholder:text-gray-400 border border-gray-200 rounded-[3px] focus:outline-none focus:border-[#00a878] transition-colors"
//               />

//               <button
//                 type="submit"
//                 className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#00a878] hover:bg-[#008f66] rounded-[3px] transition-colors cursor-pointer"
//               >
//                 SUBSCRIBE
//               </button>

//               <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
//                 <input
//                   type="checkbox"
//                   checked={agreed}
//                   onChange={(e) => setAgreed(e.target.checked)}
//                   className="mt-0.5 w-3.5 h-3.5 rounded-[2px] border-gray-300 text-[#00a878] focus:ring-[#00a878] cursor-pointer"
//                 />
//                 <span className="text-[11px] sm:text-xs text-gray-500 leading-snug">
//                   I agree to the terms and conditions and the privacy policy
//                 </span>
//               </label>

//               {statusMessage && (
//                 <p
//                   role="status"
//                   className={`text-xs pt-1 ${
//                     statusMessage.type === "success"
//                       ? "text-[#00a878] font-medium"
//                       : "text-red-500"
//                   }`}
//                 >
//                   {statusMessage.text}
//                 </p>
//               )}
//             </form>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Bar */}
//       <div className="border-t border-gray-200 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
//           {/* Social Icons */}
//           <div className="flex items-center gap-2.5">
//             <Link
//               href="https://facebook.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="Facebook"
//               className="w-8 h-8 rounded-full bg-gray-100 text-gray-700 hover:bg-[#00a878] hover:text-white flex items-center justify-center transition-colors"
//             >
//               <FaFacebookF className="w-3.5 h-3.5" />
//             </Link>
//             <Link
//               href="https://youtube.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="YouTube"
//               className="w-8 h-8 rounded-full bg-gray-100 text-gray-700 hover:bg-[#00a878] hover:text-white flex items-center justify-center transition-colors"
//             >
//               <FaYoutube className="w-3.5 h-3.5" />
//             </Link>
//             <Link
//               href="https://pinterest.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="Pinterest"
//               className="w-8 h-8 rounded-full bg-gray-100 text-gray-700 hover:bg-[#00a878] hover:text-white flex items-center justify-center transition-colors"
//             >
//               <FaPinterestP className="w-3.5 h-3.5" />
//             </Link>
//             <Link
//               href="https://instagram.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="Instagram"
//               className="w-8 h-8 rounded-full bg-gray-100 text-gray-700 hover:bg-[#00a878] hover:text-white flex items-center justify-center transition-colors"
//             >
//               <FaInstagram className="w-3.5 h-3.5" />
//             </Link>
//           </div>

//           {/* Copyright */}
//           <p className="text-xs text-gray-500 text-center">
//             © 2027 - Star Ecommerce
//           </p>

//           {/* Payment Badges */}
//           <div className="flex items-center gap-1.5 flex-wrap justify-center">
//             <span className="px-2 py-1 text-[10px] font-bold bg-[#1a1f71] text-white rounded-[2px] tracking-wider">
//               CB
//             </span>
//             <span className="px-2 py-1 bg-white border border-gray-200 rounded-[2px] flex items-center justify-center">
//               <SiVisa className="w-6 h-3.5 text-[#1A1F71]" />
//               <FaCcVisa className="text-3xl text-[#1a1f71]" />
//             </span>
//             <span className="px-2 py-1 bg-white border border-gray-200 rounded-[2px] flex items-center justify-center">
//               <SiMastercard className="w-5 h-3.5 text-[#EB001B]" />
//               <FaCcMastercard className="text-3xl text-[#eb001b]" />
//             </span>
//             <span className="px-2 py-1 bg-white border border-gray-200 rounded-[2px] flex items-center justify-center">
//               <SiAmericanexpress className="w-5 h-3.5 text-[#2E77BC]" />
//               <FaCcAmex className="text-3xl text-[#2e77bc]" />
//             </span>
//             <span className="px-2 py-1 bg-white border border-gray-200 rounded-[2px] flex items-center justify-center">
//               <SiPaypal className="w-5 h-3.5 text-[#003087]" />
//               <FaCcPaypal className="text-3xl text-[#00457c]" />
//             </span>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }








"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LuTruck,
  LuRotateCcw,
  LuWallet,
  LuGift,
  LuHeadphones,
} from "react-icons/lu";
import { BsChatDots } from "react-icons/bs";
import {
  FaFacebookF,
  FaYoutube,
  FaPinterestP,
  FaInstagram,
  FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcAmex
} from "react-icons/fa";

const FEATURES = [
  {
    id: "shipping",
    title: "Free Shipping",
    subtitle: "For all Orders Over $100",
    icon: <LuTruck className="w-9 h-9" />,
  },
  {
    id: "returns",
    title: "30 Days Returns",
    subtitle: "For an Exchange Product",
    icon: <LuRotateCcw className="w-9 h-9" />,
  },
  {
    id: "payment",
    title: "Secured Payment",
    subtitle: "Payment Cards Accepted",
    icon: <LuWallet className="w-9 h-9" />,
  },
  {
    id: "gifts",
    title: "Special Gifts",
    subtitle: "Our First Product Order",
    icon: <LuGift className="w-9 h-9" />,
  },
  {
    id: "support",
    title: "Support 24/7",
    subtitle: "Contact us Anytime",
    icon: <LuHeadphones className="w-9 h-9" />,
  },
];

const PRODUCT_LINKS = [
  { label: "Prices drop", href: "/prices-drop" },
  { label: "New products", href: "/new-products" },
  { label: "Best sales", href: "/best-sales" },
  { label: "Contact us", href: "/contact" },
  { label: "Sitemap", href: "/sitemap" },
  { label: "Stores", href: "/stores" },
];

const COMPANY_LINKS = [
  { label: "Delivery", href: "/delivery" },
  { label: "Legal Notice", href: "/legal-notice" },
  { label: "Terms and conditions of use", href: "/terms" },
  { label: "About us", href: "/about" },
  { label: "Secure payment", href: "/secure-payment" },
  { label: "Login", href: "/login" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setStatusMessage(null);

    const trimmedEmail = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedEmail || !isValidEmail) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    if (!agreed) {
      setStatusMessage({
        type: "error",
        text: "Please check the box to agree to the terms and privacy policy.",
      });
      return;
    }

    setStatusMessage({
      type: "success",
      text: "Subscribed successfully to our newsletter!",
    });
    setEmail("");
    setAgreed(false);
  };

  return (
    <footer className="w-full -z-10 bg-white text-gray-700 border-t border-gray-200">
      {/* Top Features Strip */}      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 py-8 pb-0">
        <div className="flex flex-wrap justify-center items-start gap-x-5">
          {FEATURES.map((item) => (
            <div
              key={item.id}
              className="w-[calc(50%-1rem)] sm:w-[calc(33.333%-1.5rem)] lg:w-[calc(20%-1.6rem)] flex flex-col items-center group justify-start text-center gap-2.5 h-37.5"
            >
              <div className="flex items-center justify-center text-gray-600 group-hover:animate-slow-float-2!">
                {item.icon}
              </div>
              <h3 className="w-full text-center text-sm sm:text-[15px] font-semibold text-gray-700">
                {item.title}
              </h3>
              <p className="w-full text-center text-xs text-gray-500">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-gray-200" />
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Contact us */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-base font-semibold text-gray-800">
              Contact us
            </h2>

            <div className="text-xs leading-relaxed text-gray-500 space-y-0.5">
              <p>Classyshop - Mega Super Store</p>
              <p>507-Union Trade Centre France</p>
            </div>

            <p className="text-xs text-gray-600 break-all">
              sales@starmarkert.com
            </p>

            <a
              href="tel:+919876543210"
              className="inline-block text-lg sm:text-xl font-bold text-[#00a878] hover:opacity-90 transition-opacity"
            >
              +1 (555) 019-2834
            </a>

            {/* Online Chat Button: Default has previous hover style, Hover adds animated effect */}
            <div className="pt-2">
              <Link
                href="/chat"
                aria-label="Online Chat - Get Expert Help"
                className="group inline-flex items-center gap-3 px-3.5 py-2.5 rounded-md border border-gray-200 bg-gray-50 shadow-2xs transition-all duration-300 ease-out hover:border-[#00a878] hover:bg-[#00a878]/5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00a878]"
              >
                <BsChatDots className="w-8 h-8 text-[#00a878] shrink-0 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6 animate-slow-float-2" />
                <div className="text-xs leading-snug text-left">
                  <p className="font-semibold text-gray-800 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#00a878]">
                    Online Chat
                  </p>
                  <p className="font-medium text-gray-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-gray-800">
                    Get Expert Help
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* Column 2: Products */}
          <div className="lg:col-span-2">
            <h2 className="text-base font-semibold text-gray-800 mb-4">
              Products
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-gray-500">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-[#00a878] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our company */}
          <div className="lg:col-span-3">
            <h2 className="text-base font-semibold text-gray-800 mb-4">
              Our company
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-gray-500">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-[#00a878] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Subscribe to newsletter */}
          <div className="lg:col-span-4">
            <h2 className="text-base font-semibold text-gray-800 mb-3">
              Subscribe to newsletter
            </h2>
            <p className="text-xs text-gray-500 mb-5 leading-relaxed">
              Subscribe to our latest newsletter to get news about special
              discounts.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-3.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email Address"
                aria-label="Your Email Address"
                className="w-full h-11 px-3.5 text-xs sm:text-sm bg-white text-gray-800 placeholder:text-gray-400 border border-gray-200 rounded-[3px] focus:outline-none focus:border-[#00a878] transition-colors"
              />

              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#00a878] hover:bg-[#008f66] rounded-[3px] transition-colors cursor-pointer"
              >
                SUBSCRIBE
              </button>

              <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 w-3.5 h-3.5 rounded-md accent-primary border-gray-300 text-[#00a878] focus:ring-[#00a878] cursor-pointer"
                />
                <span className="text-[11px] sm:text-xs text-gray-500 leading-snug">
                  I agree to the terms and conditions and the privacy policy
                </span>
              </label>

              {statusMessage && (
                <p
                  role="status"
                  className={`text-xs pt-1 ${
                    statusMessage.type === "success"
                      ? "text-[#00a878] font-medium"
                      : "text-red-500"
                  }`}
                >
                  {statusMessage.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 border border-gray-300 hover:border-primary rounded-full bg-gray-700/10 text-gray-700 hover:bg-[#00a878] hover:text-white flex items-center justify-center transition-colors"
            >
              <FaFacebookF className="w-4 h-4" />
            </Link>
            <Link
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-9 h-9 border border-gray-300 hover:border-primary rounded-full bg-gray-700/10 text-gray-700 hover:bg-[#00a878] hover:text-white flex items-center justify-center transition-colors"
            >
              <FaYoutube className="w-4 h-4" />
            </Link>
            <Link
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
              className="w-9 h-9 border border-gray-300 hover:border-primary rounded-full bg-gray-700/10 text-gray-700 hover:bg-[#00a878] hover:text-white flex items-center justify-center transition-colors"
            >
              <FaPinterestP className="w-4 h-4" />
            </Link>
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 border border-gray-300 hover:border-primary rounded-full bg-gray-700/10 text-gray-700 hover:bg-[#00a878] hover:text-white flex items-center justify-center transition-colors"
            >
              <FaInstagram className="w-4 h-4" />
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-xs text-gray-600 font-semibold text-center">
            © 2024 - Ecommerce Template
          </p>

          {/* Payment Badges */}
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <span className="px-2 py-1 text-[10px] font-bold bg-[#1a1f71] text-white rounded-xs tracking-wider">
              CB
            </span>
            <FaCcVisa className="text-3xl text-[#1a1f71]" />
            <FaCcMastercard className="text-3xl text-[#eb001f]" />
            <FaCcPaypal className="text-3xl text-[#00457c]" />
            <FaCcAmex className="text-3xl text-[#2e77bc]" />
          </div>
        </div>
      </div>
    </footer>
  );
}










