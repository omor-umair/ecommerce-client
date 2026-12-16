// 'use client';

// import React, { useSyncExternalStore } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { useSelector, useDispatch } from 'react-redux';
// import {
//   updateQuantity,
//   removeFromCart,
//   clearCart,
// } from '@/app/store/slices/cartSlice';

// const FREE_SHIPPING_THRESHOLD = 100;

// const emptySubscribe = () => () => {};

// function useIsClient() {
//   return useSyncExternalStore(
//     emptySubscribe,
//     () => true,
//     () => false
//   );
// }

// const StarRow = ({ rating = 0 }) => {
//   const safeRating = Math.min(5, Math.max(0, Number(rating) || 0));

//   return (
//     <div
//       className="flex items-center gap-0.5 text-amber-400"
//       aria-label={`Rating ${safeRating} out of 5`}
//     >
//       {[1, 2, 3, 4, 5].map((star) => (
//         <svg
//           key={star}
//           className={`w-3.5 h-3.5 fill-current ${
//             star <= safeRating ? 'text-amber-400' : 'text-gray-200'
//           }`}
//           viewBox="0 0 20 20"
//           aria-hidden="true"
//         >
//           <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//         </svg>
//       ))}
//     </div>
//   );
// };

// const CartPage = () => {
//   const isClient = useIsClient();
//   const dispatch = useDispatch();
//   const cartItems = useSelector((state) => state.cart?.items ?? []);

//   if (!isClient) {
//     return (
//       <section className="w-full m-auto md:container px-3 sm:px-5 md:px-3 my-8">
//         <div className="animate-pulse space-y-4">
//           <div className="h-7 w-40 bg-gray-200 rounded" />
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
//             <div className="lg:col-span-8 h-72 bg-gray-100 rounded-2xl" />
//             <div className="lg:col-span-4 h-64 bg-gray-100 rounded-2xl" />
//           </div>
//         </div>
//       </section>
//     );
//   }

//   const totalCount = cartItems.reduce(
//     (sum, item) => sum + (Number(item.quantity) || 1),
//     0
//   );

//   const subtotal = cartItems.reduce((sum, item) => {
//     const price = Number(item.price) || 0;
//     const qty = Number(item.quantity) || 1;
//     return sum + price * qty;
//   }, 0);

//   const totalSavings = cartItems.reduce((sum, item) => {
//     const price = Number(item.price) || 0;
//     const oldPrice = Number(item.oldPrice) || 0;
//     const qty = Number(item.quantity) || 1;
//     return oldPrice > price ? sum + (oldPrice - price) * qty : sum;
//   }, 0);

//   const remainingForFreeShipping = Math.max(
//     0,
//     FREE_SHIPPING_THRESHOLD - subtotal
//   );
//   const shippingProgress = Math.min(
//     100,
//     Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
//   );
//   const shippingFee =
//     cartItems.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 10;
//   const grandTotal = subtotal + shippingFee;

//   if (cartItems.length === 0) {
//     return (
//       <section className="w-full m-auto md:container px-3 sm:px-5 md:px-3 my-10">
//         <div className="max-w-lg mx-auto bg-white border border-gray-200/90 rounded-2xl p-8 text-center shadow-xs">
//           <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-50 text-[#02B290] flex items-center justify-center text-2xl font-bold">
//             0
//           </div>
//           <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
//             Your Cart is Empty
//           </h1>
//           <p className="text-sm text-gray-500 mt-2">
//             Looks like you haven&apos;t added any products to your cart yet.
//             Explore our store and discover great deals!
//           </p>
//           <Link
//             href="/"
//             className="inline-flex items-center justify-center mt-6 px-6 py-2.5 rounded-lg bg-[#02B290] hover:bg-[#029a7c] text-white text-sm font-semibold transition-colors"
//           >
//             Start Shopping
//           </Link>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="w-full m-auto md:container px-3 sm:px-5 md:px-3 my-8">
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
//         <div>
//           <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
//             Your Cart
//           </h1>
//           <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
//             There are{' '}
//             <span className="font-semibold text-gray-800">{totalCount}</span>{' '}
//             {totalCount === 1 ? 'product' : 'products'} in your cart
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => dispatch(clearCart())}
//           className="self-start sm:self-auto text-xs sm:text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg border border-red-200 transition-colors cursor-pointer"
//         >
//           Clear Cart
//         </button>
//       </div>

//       <div className="bg-white border border-gray-200/80 rounded-xl p-3.5 mb-6 shadow-2xs">
//         <p className="text-xs sm:text-sm text-gray-700 mb-2">
//           {remainingForFreeShipping === 0 ? (
//             <span className="font-semibold text-[#02B290]">
//               You have unlocked Free Shipping on this order!
//             </span>
//           ) : (
//             <>
//               Add{' '}
//               <span className="font-semibold text-gray-900">
//                 ${remainingForFreeShipping.toFixed(2)}
//               </span>{' '}
//               more to unlock{' '}
//               <span className="font-semibold text-[#02B290]">
//                 Free Shipping
//               </span>
//             </>
//           )}
//         </p>
//         <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
//           <div
//             className="h-full bg-[#02B290] transition-all duration-300 rounded-full"
//             style={{ width: `${shippingProgress}%` }}
//           />
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
//         <div className="lg:col-span-8 bg-white border border-gray-200/90 rounded-2xl divide-y divide-gray-100 shadow-2xs overflow-hidden">
//           {cartItems.map((item, index) => {
//             const price = Number(item.price) || 0;
//             const oldPrice =
//               item.oldPrice !== undefined && item.oldPrice !== null
//                 ? Number(item.oldPrice)
//                 : null;
//             const qty = Number(item.quantity) || 1;
//             const maxStock =
//               typeof item.stock === 'number' && item.stock > 0
//                 ? item.stock
//                 : 999;
//             const discountPercent =
//               oldPrice && oldPrice > price
//                 ? Math.round(((oldPrice - price) / oldPrice) * 100)
//                 : 0;
//             const lineTotal = price * qty;
//             const formattedIndex = String(index + 1).padStart(2, '0');

//             const rawImg =
//               (Array.isArray(item.images) && item.images[0]) ||
//               item.image ||
//               '';
//             const safeImg =
//               typeof rawImg === 'string' && rawImg.startsWith('/')
//                 ? rawImg
//                 : '';

//             const handleDirectQtyChange = (e) => {
//               const rawVal = e.target.value;
//               if (rawVal === '') {
//                 dispatch(updateQuantity({ id: item.id, quantity: 1 }));
//                 return;
//               }
//               const parsed = parseInt(rawVal, 10);
//               if (Number.isNaN(parsed)) return;
//               const clamped = Math.min(maxStock, Math.max(1, parsed));
//               dispatch(updateQuantity({ id: item.id, quantity: clamped }));
//             };

//             return (
//               <div
//                 key={`${item.id}-${item.selectedSize ?? ''}-${item.selectedColor ?? ''}`}
//                 className="relative pt-8 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between hover:bg-gray-50/50 transition-colors"
//               >
//                 {/* উপরের বাম কোণায় ছোট ইনডেক্স ব্যাজ */}
//                 <span
//                   aria-label={`Item ${index + 1}`}
//                   className="absolute top-1.5 left-1.5 z-10 h-5 min-w-6 px-1.5 rounded-md bg-gray-100/95 border border-gray-200 text-[10px] font-bold text-gray-600 tracking-tight flex items-center justify-center select-none"
//                 >
//                 {formattedIndex}
//                 </span>

//                 {/* ছোট স্ক্রিনে ডান পাশের ওপরে, বড় স্ক্রিনে ডান কলামে স্বাভাবিক অবস্থানে */}
//                 <button
//                   type="button"
//                   onClick={() => dispatch(removeFromCart(item.id))}
//                   aria-label={`Remove ${item.title}`}
//                   title="Remove item"
//                   className="absolute top-2.5 right-2.5 sm:hidden w-8 h-8 shrink-0 rounded-lg border border-gray-200 bg-gray-50 text-gray-600 hover:text-red-600 hover:bg-red-50 hover:border-red-200 flex items-center justify-center text-sm font-semibold transition-colors cursor-pointer z-10"
//                 >
//                   ✕
//                 </button>

//                 <div className="flex gap-3 sm:gap-4 items-start sm:items-center flex-1 min-w-0 pr-8 sm:pr-0">
//                   <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 bg-[#f8f8f6] rounded-xl border border-gray-200/70 overflow-hidden flex items-center justify-center">
//                     {safeImg ? (
//                       <Image
//                         src={safeImg}
//                         alt={item.title || 'Cart item'}
//                         fill
//                         sizes="96px"
//                         className="object-contain p-2"
//                       />
//                     ) : (
//                       <span className="text-[11px] text-gray-400 font-medium">
//                         No Image
//                       </span>
//                     )}
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     {item.category && (
//                       <span className="inline-block text-[11px] uppercase tracking-wider font-medium text-gray-400">
//                         {String(item.category).replaceAll('-', ' ')}
//                       </span>
//                     )}

//                     <h2 className="text-sm sm:text-base font-semibold text-gray-900 line-clamp-2 mt-0.5">
//                       {item.title}
//                     </h2>

//                     {(item.selectedSize || item.selectedColor) && (
//                       <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-gray-500">
//                         {item.selectedSize && (
//                           <span>Size: {item.selectedSize}</span>
//                         )}
//                         {item.selectedColor && (
//                           <span>Color: {item.selectedColor}</span>
//                         )}
//                       </div>
//                     )}

//                     <div className="flex items-center gap-2 mt-1">
//                       <StarRow rating={item.rating} />
//                       <span className="text-xs text-gray-400">
//                         ({maxStock} in stock)
//                       </span>
//                     </div>

//                     <div className="flex flex-wrap items-center gap-3 mt-3">
//                       <div className="inline-flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden">
//                         <button
//                           type="button"
//                           onClick={() =>
//                             dispatch(
//                               updateQuantity({ id: item.id, quantity: qty - 1 })
//                             )
//                           }
//                           aria-label="Decrease quantity"
//                           className="w-8 h-8 shrink-0 flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
//                         >
//                           −
//                         </button>

//                         <input
//                           type="number"
//                           min={1}
//                           max={maxStock}
//                           value={qty}
//                           onChange={handleDirectQtyChange}
//                           aria-label={`Quantity for ${item.title}`}
//                           className="w-14 h-8 text-center text-xs sm:text-sm font-semibold text-gray-900 border-x border-gray-200 focus:outline-none focus:bg-emerald-50/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
//                         />

//                         <button
//                           type="button"
//                           onClick={() =>
//                             dispatch(
//                               updateQuantity({
//                                 id: item.id,
//                                 quantity: Math.min(maxStock, qty + 1),
//                               })
//                             )
//                           }
//                           disabled={qty >= maxStock}
//                           aria-label="Increase quantity"
//                           className="w-8 h-8 shrink-0 flex items-center justify-center text-gray-700 hover:bg-gray-100 disabled:opacity-40 transition-colors cursor-pointer"
//                         >
//                           +
//                         </button>
//                       </div>

//                       <div className="flex items-baseline gap-2">
//                         <span className="text-sm sm:text-base font-bold text-[#ea580c]">
//                           ${price.toFixed(2)}
//                         </span>
//                         {oldPrice !== null && oldPrice > price && (
//                           <span className="text-xs text-gray-400 line-through">
//                             ${oldPrice.toFixed(2)}
//                           </span>
//                         )}
//                         {discountPercent > 0 && (
//                           <span className="text-xs font-semibold text-[#02B290]">
//                             {discountPercent}% OFF
//                           </span>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* বড় স্ক্রিনে ডান কলামে ক্রস বাটন ও আইটেম টোটাল */}
//                 <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
//                   <button
//                     type="button"
//                     onClick={() => dispatch(removeFromCart(item.id))}
//                     aria-label={`Remove ${item.title}`}
//                     title="Remove item"
//                     className="hidden sm:flex w-8 h-8 shrink-0 rounded-lg border border-gray-200 bg-gray-50 text-gray-600 hover:text-red-600 hover:bg-red-50 hover:border-red-200 items-center justify-center text-sm font-semibold transition-colors cursor-pointer"
//                   >
//                     ✕
//                   </button>

//                   <div className="text-left sm:text-right w-full sm:w-auto">
//                     <span className="block text-[11px] text-gray-400">
//                       Item Total
//                     </span>
//                     <span className="text-sm sm:text-base font-bold text-gray-900">
//                       ${lineTotal.toFixed(2)}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         <aside className="lg:col-span-4 bg-white border border-gray-200/90 rounded-2xl p-5 sm:p-6 shadow-2xs lg:sticky lg:top-6">
//           <h2 className="text-lg font-bold text-gray-900 pb-3.5 border-b border-gray-100">
//             Cart Totals
//           </h2>

//           <div className="space-y-3.5 py-4 border-b border-gray-100 text-sm">
//             <div className="flex items-center justify-between">
//               <span className="text-gray-600">Subtotal</span>
//               <span className="font-semibold text-gray-900">
//                 ${subtotal.toFixed(2)}
//               </span>
//             </div>

//             {totalSavings > 0 && (
//               <div className="flex items-center justify-between text-[#02B290]">
//                 <span>You Save</span>
//                 <span className="font-semibold">
//                   −${totalSavings.toFixed(2)}
//                 </span>
//               </div>
//             )}

//             <div className="flex items-center justify-between">
//               <span className="text-gray-600">Shipping</span>
//               <span className="font-medium text-gray-900">
//                 {shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}
//               </span>
//             </div>

//             <div className="flex items-center justify-between">
//               <span className="text-gray-600">Estimate for</span>
//               <span className="font-medium text-gray-900">Bangladesh</span>
//             </div>
//           </div>

//           <div className="flex items-center justify-between py-4">
//             <span className="text-base font-bold text-gray-900">Total</span>
//             <span className="text-lg font-bold text-[#ea580c]">
//               ${grandTotal.toFixed(2)}
//             </span>
//           </div>

//           <Link
//             href="/checkout"
//             className="block w-full text-center py-3 px-4 rounded-xl bg-[#02B290] hover:bg-[#029a7c] text-white text-sm font-semibold transition-colors cursor-pointer"
//           >
//             Proceed to Checkout
//           </Link>

//           <Link
//             href="/"
//             className="block w-full text-center mt-3 py-2 px-4 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs sm:text-sm font-medium transition-colors"
//           >
//             Continue Shopping
//           </Link>
//         </aside>
//       </div>
//     </section>
//   );
// };

// export default CartPage;










'use client';

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSelector, useDispatch } from 'react-redux';
import {
  updateQuantity,
  removeFromCart,
  clearCart,
} from '@/app/store/slices/cartSlice';

const FREE_SHIPPING_THRESHOLD = 100;

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const StarRow = ({ rating = 0 }) => {
  const safeRating = Math.min(5, Math.max(0, Number(rating) || 0));

  return (
    <div
      className="flex items-center gap-0.5 text-amber-400"
      aria-label={`Rating ${safeRating} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 fill-current ${
            star <= safeRating ? 'text-amber-400' : 'text-gray-200'
          }`}
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

const CartPage = () => {
  const isClient = useIsClient();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart?.items ?? []);

  if (!isClient) {
    return (
      <section className="w-full m-auto md:container px-3 sm:px-5 md:px-3 my-8">
        <div className="animate-pulse space-y-4">
          <div className="h-7 w-40 bg-gray-200 rounded" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 h-72 bg-gray-100 rounded-2xl" />
            <div className="lg:col-span-4 h-64 bg-gray-100 rounded-2xl" />
          </div>
        </div>
      </section>
    );
  }

  const totalCount = cartItems.reduce(
    (sum, item) => sum + (Number(item.quantity) || 1),
    0
  );

  const subtotal = cartItems.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const qty = Number(item.quantity) || 1;
    return sum + price * qty;
  }, 0);

  const totalSavings = cartItems.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const oldPrice = Number(item.oldPrice) || 0;
    const qty = Number(item.quantity) || 1;
    return oldPrice > price ? sum + (oldPrice - price) * qty : sum;
  }, 0);

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const shippingFee =
    cartItems.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 10;
  const grandTotal = subtotal + shippingFee;

  if (cartItems.length === 0) {
    return (
      <section className="w-full m-auto md:container px-3 sm:px-5 md:px-3 my-10">
        <div className="max-w-lg mx-auto bg-white border border-gray-200/90 rounded-2xl p-8 text-center shadow-xs">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-50 text-[#02B290] flex items-center justify-center text-2xl font-bold">
            0
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Your Cart is Empty
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Looks like you haven&apos;t added any products to your cart yet.
            Explore our store and discover great deals!
          </p>
          <Link
            href="/products"
            className="inline-flex items-center justify-center mt-6 px-6 py-2.5 rounded-lg bg-[#02B290] hover:bg-[#029a7c] text-white text-sm font-semibold transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full m-auto md:container px-3 sm:px-5 md:px-3 my-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Your Cart
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            There are{' '}
            <span className="font-semibold text-gray-800">{totalCount}</span>{' '}
            {totalCount === 1 ? 'product' : 'products'} in your cart
          </p>
        </div>

        <button
          type="button"
          onClick={() => dispatch(clearCart())}
          className="self-start sm:self-auto text-xs sm:text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg border border-red-200 transition-colors cursor-pointer"
        >
          Clear Cart
        </button>
      </div>

      <div className="bg-white border border-gray-200/80 rounded-xl p-3.5 mb-6 shadow-2xs">
        <p className="text-xs sm:text-sm text-gray-700 mb-2">
          {remainingForFreeShipping === 0 ? (
            <span className="font-semibold text-[#02B290]">
              You have unlocked Free Shipping on this order!
            </span>
          ) : (
            <>
              Add{' '}
              <span className="font-semibold text-gray-900">
                ${remainingForFreeShipping.toFixed(2)}
              </span>{' '}
              more to unlock{' '}
              <span className="font-semibold text-[#02B290]">
                Free Shipping
              </span>
            </>
          )}
        </p>
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#02B290] transition-all duration-300 rounded-full"
            style={{ width: `${shippingProgress}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-white border border-gray-200/90 rounded-2xl divide-y divide-gray-100 shadow-2xs overflow-hidden">
          {cartItems.map((item, index) => {
            const price = Number(item.price) || 0;
            const oldPrice =
              item.oldPrice !== undefined && item.oldPrice !== null
                ? Number(item.oldPrice)
                : null;
            const qty = Number(item.quantity) || 1;
            const maxStock =
              typeof item.stock === 'number' && item.stock > 0
                ? item.stock
                : 999;
            const discountPercent =
              oldPrice && oldPrice > price
                ? Math.round(((oldPrice - price) / oldPrice) * 100)
                : 0;
            const lineTotal = price * qty;
            const formattedIndex = String(index + 1).padStart(2, '0');

            const rawImg =
              (Array.isArray(item.images) && item.images[0]) ||
              item.image ||
              '';
            const safeImg =
              typeof rawImg === 'string' && rawImg.startsWith('/')
                ? rawImg
                : '';

            const handleDirectQtyChange = (e) => {
              const rawVal = e.target.value;
              if (rawVal === '') {
                dispatch(
                  updateQuantity({
                    id: item.id,
                    selectedSize: item.selectedSize,
                    selectedColor: item.selectedColor,
                    quantity: 1,
                  })
                );
                return;
              }
              const parsed = parseInt(rawVal, 10);
              if (Number.isNaN(parsed)) return;
              const clamped = Math.min(maxStock, Math.max(1, parsed));
              dispatch(
                updateQuantity({
                  id: item.id,
                  selectedSize: item.selectedSize,
                  selectedColor: item.selectedColor,
                  quantity: clamped,
                })
              );
            };

            return (
              <div
                key={`${item.id}-${item.selectedSize ?? ''}-${item.selectedColor ?? ''}`}
                className="relative pt-8 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between hover:bg-gray-50/50 transition-colors"
              >
                <span
                  aria-label={`Item ${index + 1}`}
                  className="absolute top-1.5 left-1.5 z-10 h-5 min-w-6 px-1.5 rounded-md bg-gray-100/95 border border-gray-200 text-[10px] font-bold text-gray-600 tracking-tight flex items-center justify-center select-none"
                >
                  {formattedIndex}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    dispatch(
                      removeFromCart({
                        id: item.id,
                        selectedSize: item.selectedSize,
                        selectedColor: item.selectedColor,
                      })
                    )
                  }
                  aria-label={`Remove ${item.title}`}
                  title="Remove item"
                  className="absolute top-2.5 right-2.5 sm:hidden w-8 h-8 shrink-0 rounded-lg border border-gray-200 bg-gray-50 text-gray-600 hover:text-red-600 hover:bg-red-50 hover:border-red-200 flex items-center justify-center text-sm font-semibold transition-colors cursor-pointer z-10"
                >
                  ✕
                </button>

                <div className="flex gap-3 sm:gap-4 items-start sm:items-center flex-1 min-w-0 pr-8 sm:pr-0">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 bg-[#f8f8f6] rounded-xl border border-gray-200/70 overflow-hidden flex items-center justify-center">
                    {safeImg ? (
                      <Image
                        src={safeImg}
                        alt={item.title || 'Cart item'}
                        fill
                        sizes="96px"
                        className="object-contain p-2"
                      />
                    ) : (
                      <span className="text-[11px] text-gray-400 font-medium">
                        No Image
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    {item.category && (
                      <span className="inline-block text-[11px] uppercase tracking-wider font-medium text-gray-400">
                        {String(item.category).replaceAll('-', ' ')}
                      </span>
                    )}

                    <h2 className="text-sm sm:text-base font-semibold text-gray-900 line-clamp-2 mt-0.5">
                      {item.title}
                    </h2>

                    {(item.selectedSize || item.selectedColor) && (
                      <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-gray-500">
                        {item.selectedSize && (
                          <span>Size: {item.selectedSize}</span>
                        )}
                        {item.selectedColor && (
                          <span>Color: {item.selectedColor}</span>
                        )}
                      </div>
                    )}

                    <div className="flex items-center gap-2 mt-1">
                      <StarRow rating={item.rating} />
                      <span className="text-xs text-gray-400">
                        ({maxStock} in stock)
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-3">
                      <div className="inline-flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                id: item.id,
                                selectedSize: item.selectedSize,
                                selectedColor: item.selectedColor,
                                quantity: qty - 1,
                              })
                            )
                          }
                          aria-label="Decrease quantity"
                          className="w-8 h-8 shrink-0 flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                        >
                          −
                        </button>

                        <input
                          type="number"
                          min={1}
                          max={maxStock}
                          value={qty}
                          onChange={handleDirectQtyChange}
                          aria-label={`Quantity for ${item.title}`}
                          className="w-14 h-8 text-center text-xs sm:text-sm font-semibold text-gray-900 border-x border-gray-200 focus:outline-none focus:bg-emerald-50/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                id: item.id,
                                selectedSize: item.selectedSize,
                                selectedColor: item.selectedColor,
                                quantity: Math.min(maxStock, qty + 1),
                              })
                            )
                          }
                          disabled={qty >= maxStock}
                          aria-label="Increase quantity"
                          className="w-8 h-8 shrink-0 flex items-center justify-center text-gray-700 hover:bg-gray-100 disabled:opacity-40 transition-colors cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <div className="flex items-baseline gap-2">
                        <span className="text-sm sm:text-base font-bold text-[#ea580c]">
                          ${price.toFixed(2)}
                        </span>
                        {oldPrice !== null && oldPrice > price && (
                          <span className="text-xs text-gray-400 line-through">
                            ${oldPrice.toFixed(2)}
                          </span>
                        )}
                        {discountPercent > 0 && (
                          <span className="text-xs font-semibold text-[#02B290]">
                            {discountPercent}% OFF
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(
                        removeFromCart({
                          id: item.id,
                          selectedSize: item.selectedSize,
                          selectedColor: item.selectedColor,
                        })
                      )
                    }
                    aria-label={`Remove ${item.title}`}
                    title="Remove item"
                    className="hidden sm:flex w-8 h-8 shrink-0 rounded-lg border border-gray-200 bg-gray-50 text-gray-600 hover:text-red-600 hover:bg-red-50 hover:border-red-200 items-center justify-center text-sm font-semibold transition-colors cursor-pointer"
                  >
                    ✕
                  </button>

                  <div className="text-left sm:text-right w-full sm:w-auto">
                    <span className="block text-[11px] text-gray-400">
                      Item Total
                    </span>
                    <span className="text-sm sm:text-base font-bold text-gray-900">
                      ${lineTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="lg:col-span-4 bg-white border border-gray-200/90 rounded-2xl p-5 sm:p-6 shadow-2xs lg:sticky lg:top-6">
          <h2 className="text-lg font-bold text-gray-900 pb-3.5 border-b border-gray-100">
            Cart Totals
          </h2>

          <div className="space-y-3.5 py-4 border-b border-gray-100 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold text-gray-900">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            {totalSavings > 0 && (
              <div className="flex items-center justify-between text-[#02B290]">
                <span>You Save</span>
                <span className="font-semibold">
                  −${totalSavings.toFixed(2)}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="text-gray-600">Shipping</span>
              <span className="font-medium text-gray-900">
                {shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-600">Estimate for</span>
              <span className="font-medium text-gray-900">Bangladesh</span>
            </div>
          </div>

          <div className="flex items-center justify-between py-4">
            <span className="text-base font-bold text-gray-900">Total</span>
            <span className="text-lg font-bold text-[#ea580c]">
              ${grandTotal.toFixed(2)}
            </span>
          </div>

          <Link
            href="/checkout"
            className="block w-full text-center py-3 px-4 rounded-xl bg-[#02B290] hover:bg-[#029a7c] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Proceed to Checkout
          </Link>

          <Link
            href="/"
            className="block w-full text-center mt-3 py-2 px-4 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs sm:text-sm font-medium transition-colors"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </section>
  );
};

export default CartPage;