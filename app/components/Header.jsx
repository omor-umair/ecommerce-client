// import Search from "@/app/components/Search";
// import Nav from "@/app/components/Nav";
// import Link from "next/link";
// import { PiLineVerticalLight } from "react-icons/pi";
// import { FiShoppingBag } from "react-icons/fi";
// import { IoBagHandle } from "react-icons/io5";
// import { IoMdHeartEmpty } from "react-icons/io";
// import { useSelector } from "react-redux";

// const Header = () => {
//     const cartItems = useSelector((state) => state.cart?.items ?? []);
//     console.log(cartItems)
//   return (
//     <div className="sticky top-0 z-40 bg-white">
//       <header className="">
//         <div className="md:container w-full m-auto px-0 flex flex-wrap  items-center justify-between gap-y-3 border-b border-b-gray-200 py-4">
//           <Link
//             href="/"
//             className="order-1 md:order-1 lg:order-1 flex items-center p-1 w-fit ml-3 md:ml-0"
//           >
//             <IoBagHandle className="text-4xl text-primary mr-1 md:mr-2" />
//             <span className="text-2xl whitespace-nowrap text-gray-800 font-roboto font-bold">
//               Star Market
//             </span>
//           </Link>
//           {/* <div className="order-3 md:order-3 lg:order-2 w-full lg:w-[500px] xl:w-[600px] px-5 md:px-2"> */}
//           <div className="order-3 md:order-3 lg:order-2 w-full lg:w-125 xl:w-150 px-5 md:px-2">
//             <Search className="w-full" />
//           </div>

//           <div className="order-2 md:order-2 lg:order-3 flex items-center gap-2 md:gap-3 mr-4 md:mr-0 text-gray-800 font-medium">
//             {/* Login & Register Links */}
//             <div className="flex items-center gap-1 text-sm tracking-wide">
//               <Link
//                 href="/login"
//                 className="hover:text-primary p-2 transition-colors duration-200"
//               >
//                 Login
//               </Link>
//               {/* <span className="text-gray-300 font-black">|</span> */}
//               <span className="text-gray-400 font-black text-xl -m-2!"><PiLineVerticalLight /></span>
//               <Link
//                 href="/register"
//                 className="hover:text-primary p-2 transition-colors duration-200"
//               >
//                 Register
//               </Link>
//             </div>

//             {/* Action Icons with Badges */}
//             <div className="flex items-center gap-2">
//               {/* Wishlist Icon */}
//               <Link
//                 href="/wishlist"
//                 className="relative p-1 text-gray-700 hover:text-primary transition-colors"
//               >
//                 {/* <FiHeart className="text-2xl stroke-[1.5]" /> */}
//                 <IoMdHeartEmpty className="text-2xl stroke-[1.5]" />
//                 <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
//                   5
//                 </span>
//               </Link>

//               {/* Shopping Cart Icon */}
//               <Link
//                 href="/cart"
//                 className="relative p-1 text-gray-700 hover:text-primary transition-colors"
//               >
//                 <FiShoppingBag className="text-2xl stroke-[1.5]" />
//                 <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
//                   3
//                 </span>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </header>

      
//       <div className="md:container w-full m-auto px-5 md:px-3">
//         <Nav className="" />
//       </div>
//     </div>
//   );
// };

// export default Header;


// 'use client';

// import Search from '@/app/components/Search';
// import Nav from '@/app/components/Nav';
// import Link from 'next/link';
// import { PiLineVerticalLight } from 'react-icons/pi';
// import { FiShoppingBag } from 'react-icons/fi';
// import { IoBagHandle } from 'react-icons/io5';
// import { IoMdHeartEmpty } from 'react-icons/io';
// import { useSelector } from 'react-redux';

// const Header = () => {
//   const cartItems = useSelector((state) => state.cart?.items ?? []);
//   const totalCartCount = cartItems.reduce(
//     (sum, item) => sum + (Number(item.quantity) || 1),
//     0
//   );

//   return (
//     <div className="sticky top-0 z-40 bg-white">
//       <header className="">
//         <div className="md:container w-full m-auto px-0 flex flex-wrap items-center justify-between gap-y-3 border-b border-b-gray-200 py-4">
//           <Link
//             href="/"
//             className="order-1 md:order-1 lg:order-1 flex items-center p-1 w-fit ml-3 md:ml-0"
//           >
//             <IoBagHandle className="text-4xl text-primary mr-1 md:mr-2" />
//             <span className="text-2xl whitespace-nowrap text-gray-800 font-roboto font-bold">
//               Star Market
//             </span>
//           </Link>

//           <div className="order-3 md:order-3 lg:order-2 w-full lg:w-125 xl:w-150 px-5 md:px-2">
//             <Search className="w-full" />
//           </div>

//           <div className="order-2 md:order-2 lg:order-3 flex items-center gap-2 md:gap-3 mr-4 md:mr-0 text-gray-800 font-medium">
//             <div className="flex items-center gap-1 text-sm tracking-wide">
//               <Link
//                 href="/login"
//                 className="hover:text-primary p-2 transition-colors duration-200"
//               >
//                 Login
//               </Link>
//               <span className="text-gray-400 font-black text-xl -m-2!">
//                 <PiLineVerticalLight />
//               </span>
//               <Link
//                 href="/register"
//                 className="hover:text-primary p-2 transition-colors duration-200"
//               >
//                 Register
//               </Link>
//             </div>

//             <div className="flex items-center gap-2">
//               <Link
//                 href="/wishlist"
//                 className="relative p-1 text-gray-700 hover:text-primary transition-colors"
//               >
//                 <IoMdHeartEmpty className="text-2xl stroke-[1.5]" />
//                 <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
//                   5
//                 </span>
//               </Link>

//               <Link
//                 href="/cart"
//                 className="relative p-1 text-gray-700 hover:text-primary transition-colors"
//               >
//                 <FiShoppingBag className="text-2xl stroke-[1.5]" />
//                 <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
//                   {totalCartCount}
//                 </span>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </header>

//       <div className="md:container w-full m-auto px-5 md:px-3">
//         <Nav className="" />
//       </div>
//     </div>
//   );
// };

// export default Header;


'use client';

import React, { useSyncExternalStore } from 'react';
import Search from '@/app/components/Search';
import Nav from '@/app/components/Nav';
import Link from 'next/link';
import { PiLineVerticalLight } from 'react-icons/pi';
import { FiShoppingBag } from 'react-icons/fi';
import { IoBagHandle } from 'react-icons/io5';
import { IoMdHeartEmpty } from 'react-icons/io';
import { useSelector } from 'react-redux';

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const hasValidCount = (value) => {
  const num = Number(value);
  return Number.isFinite(num) && num > 0;
};

const Header = () => {
  const isClient = useIsClient();
  const cartItems = useSelector((state) => state.cart?.items ?? []);
  const wishlistItems = useSelector((state) => state.wishlist?.items ?? []);

  const totalCartCount = isClient
    ? cartItems.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0)
    : 0;

  const totalWishlistCount = isClient
    ? Array.isArray(wishlistItems)
      ? wishlistItems.length
      : 0
    : 0;

  const showCartBadge = isClient && hasValidCount(totalCartCount);
  const showWishlistBadge = isClient && hasValidCount(totalWishlistCount);

  return (
    <div className="sticky top-0 z-40 bg-white">
      <header className="">
        <div className="md:container w-full m-auto px-0 flex flex-wrap items-center justify-between gap-y-3 border-b border-b-gray-200 py-4">
          <Link
            href="/"
            className="order-1 md:order-1 lg:order-1 flex items-center p-1 w-fit ml-3 md:ml-0"
          >
            <IoBagHandle className="text-4xl text-primary mr-1 md:mr-2" />
            <span className="text-2xl whitespace-nowrap text-gray-800 font-roboto font-bold">
              Star Market
            </span>
          </Link>

          <div className="order-3 md:order-3 lg:order-2 w-full lg:w-125 xl:w-150 px-5 md:px-2">
            <Search className="w-full" />
          </div>

          <div className="order-2 md:order-2 lg:order-3 flex items-center gap-2 md:gap-3 mr-4 md:mr-0 text-gray-800 font-medium">
            <div className="flex items-center gap-1 text-sm tracking-wide">
              <Link
                href="/login"
                className="hover:text-primary p-2 transition-colors duration-200"
              >
                Login
              </Link>
              <span className="text-gray-400 font-black text-xl -m-2!">
                <PiLineVerticalLight />
              </span>
              <Link
                href="/signup"
                className="hover:text-primary p-2 transition-colors duration-200"
              >
                Sign Up
              </Link>
            </div>

            <div className="flex items-center gap-2">
              {/* Wishlist Icon */}
              <Link
                href="/wishlist"
                className="relative p-1 text-gray-700 hover:text-primary transition-colors"
              >
                <IoMdHeartEmpty className="text-2xl stroke-[1.5]" />
                {showWishlistBadge && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                    {totalWishlistCount}
                  </span>
                )}
              </Link>

              {/* Shopping Cart Icon */}
              <Link
                href="/cart"
                className="relative p-1 text-gray-700 hover:text-primary transition-colors"
              >
                <FiShoppingBag className="text-2xl stroke-[1.5]" />
                {showCartBadge && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                    {totalCartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="md:container w-full m-auto px-5 md:px-3">
        <Nav className="" />
      </div>
    </div>
  );
};

export default Header;