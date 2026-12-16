'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const createSlugFromTitle = (title, id) => {
  if (!title || typeof title !== 'string') {
    return id ? `product-${id}` : 'product';
  }

  const baseSlug = title
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');

  return id ? `${baseSlug}-${id}` : baseSlug;
};

const StarRating = ({ rating }) => {
  const safeRating = Math.min(5, Math.max(0, Number(rating) || 0));

  return (
    <div
      className="flex items-center gap-0.5 text-amber-400"
      aria-label={`Rating: ${safeRating} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 fill-current ${
            star <= safeRating ? 'text-amber-400' : 'text-gray-300'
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

const ProductItem = ({ product }) => {
  if (!product) return null;

  const generatedSlug = createSlugFromTitle(product.title, product.id);
  const productUrl = `/products`;

  const safeImage =
    typeof product.image === 'string' && product.image.startsWith('/')
      ? product.image
      : '/products/placeholder.png';

  const priceNum = Number(product.price) || 0;
  const oldPriceNum =
    product.oldPrice !== undefined && product.oldPrice !== null
      ? Number(product.oldPrice)
      : null;

  return (
    <article className="group h-full flex flex-col justify-between border border-gray-200 rounded-lg p-3 shadow-xs hover:shadow-md hover:border-primary/60 transition-all duration-300 bg-white">
      <div>
        <Link
          href={productUrl}
          className="relative block w-full h-36 mb-3 rounded-lg overflow-hidden bg-[#f8f8f6]"
        >
          <Image
            src={safeImage}
            alt={product.title || 'Product image'}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
            className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <Link href={productUrl}>
          <h3 className="text-xs sm:text-sm font-medium text-gray-800 group-hover:text-primary transition-colors line-clamp-2 leading-snug mb-2">
            {product.title}
          </h3>
        </Link>
      </div>

      <div className="mt-auto pt-1">
        <div className="mb-2">
          <StarRating rating={product.rating} />
        </div>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-sm sm:text-base font-bold text-red-500">
            ${priceNum.toFixed(2)}
          </span>
          {oldPriceNum !== null && oldPriceNum > priceNum && (
            <span className="text-xs sm:text-sm text-gray-400 line-through">
              ${oldPriceNum.toFixed(2)}
            </span>
          )}
        </div>

        <Link
          href={productUrl}
          className="block w-full text-center py-2 px-3 rounded-md text-xs sm:text-sm font-semibold border bg-primary/5 text-primary border-primary/40 hover:bg-primary hover:text-white transition-all duration-200"
        >
          View Product
        </Link>
      </div>
    </article>
  );
};

export default ProductItem;




































// 'use client';

// import React from 'react';
// import Link from 'next/link';
// import Image from 'next/image';

// const extractProductId = (product) => {
//   const rawId = product?.id ?? product?._id ?? product?.productId ?? '';
//   return String(rawId).trim().replace(/[^a-zA-Z0-9_-]/g, '');
// };

// const createSlugFromTitle = (title, id) => {
//   const baseSlug =
//     typeof title === 'string' && title.trim()
//       ? title
//           .toLowerCase()
//           .trim()
//           .replace(/['’]/g, '')
//           .replace(/[^a-z0-9\s-]/g, '')
//           .replace(/\s+/g, '-')
//           .replace(/-+/g, '-')
//           .replace(/^-+|-+$/g, '')
//       : 'product';

//   const cleanId = id ? String(id).trim() : '';
//   const safeBase = baseSlug || 'product';

//   if (!cleanId) return safeBase;
//   if (safeBase === cleanId || safeBase.endsWith(`-${cleanId}`)) {
//     return safeBase;
//   }
//   return `${safeBase}-${cleanId}`;
// };

// const getSafeProductImage = (product) => {
//   const candidates = [
//     ...(Array.isArray(product?.images) ? product.images : []),
//     product?.image,
//     product?.imageUrl,
//   ];

//   for (const raw of candidates) {
//     if (typeof raw !== 'string') continue;
//     const trimmed = raw.trim();
//     if (!trimmed) continue;

//     if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
//       return trimmed;
//     }

//     try {
//       const parsed = new URL(trimmed);
//       if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
//         return parsed.toString();
//       }
//     } catch {
//       // ignore invalid URL
//     }
//   }

//   return '/products/placeholder.png';
// };

// const StarRating = ({ rating }) => {
//   const safeRating = Math.min(5, Math.max(0, Number(rating) || 0));

//   return (
//     <div
//       className="flex items-center gap-0.5 text-amber-400"
//       aria-label={`Rating: ${safeRating} out of 5`}
//     >
//       {[1, 2, 3, 4, 5].map((star) => (
//         <svg
//           key={star}
//           className={`w-3.5 h-3.5 fill-current ${
//             star <= safeRating ? 'text-amber-400' : 'text-gray-300'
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

// const ProductItem = ({ product }) => {
//   if (!product) return null;

//   const productId = extractProductId(product);
//   const titleText =
//     typeof product.title === 'string' && product.title.trim()
//       ? product.title.trim()
//       : typeof product.name === 'string' && product.name.trim()
//       ? product.name.trim()
//       : 'Untitled Product';

//   const productSlug = createSlugFromTitle(titleText, productId);
//   const productUrl = `/products/${productSlug}`;

//   const safeImage = getSafeProductImage(product);

//   const rawPrice = Number(product.price);
//   const priceNum = Number.isFinite(rawPrice) && rawPrice >= 0 ? rawPrice : 0;

//   const rawOldPrice =
//     product.oldPrice !== undefined &&
//     product.oldPrice !== null &&
//     product.oldPrice !== ''
//       ? Number(product.oldPrice)
//       : product.compareAtPrice !== undefined &&
//         product.compareAtPrice !== null &&
//         product.compareAtPrice !== ''
//       ? Number(product.compareAtPrice)
//       : null;

//   const oldPriceNum =
//     rawOldPrice !== null && Number.isFinite(rawOldPrice) && rawOldPrice > priceNum
//       ? rawOldPrice
//       : null;

//   return (
//     <article className="group h-full flex flex-col justify-between border border-gray-200 rounded-lg p-3 shadow-xs hover:shadow-md hover:border-primary/60 transition-all duration-300 bg-white">
//       <div>
//         <Link
//           href={productUrl}
//           className="relative block w-full h-36 mb-3 rounded-lg overflow-hidden bg-[#f8f8f6]"
//         >
//           <Image
//             src={safeImage}
//             alt={titleText}
//             fill
//             sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
//             className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-105"
//           />
//         </Link>

//         <Link href={productUrl}>
//           <h3 className="text-xs sm:text-sm font-medium text-gray-800 group-hover:text-primary transition-colors line-clamp-2 leading-snug mb-2">
//             {titleText}
//           </h3>
//         </Link>
//       </div>

//       <div className="mt-auto pt-1">
//         <div className="mb-2">
//           <StarRating rating={product.rating} />
//         </div>

//         <div className="flex items-baseline gap-2 mb-3">
//           <span className="text-sm sm:text-base font-bold text-red-500">
//             ${priceNum.toFixed(2)}
//           </span>
//           {oldPriceNum !== null && (
//             <span className="text-xs sm:text-sm text-gray-400 line-through">
//               ${oldPriceNum.toFixed(2)}
//             </span>
//           )}
//         </div>

//         <Link
//           href={productUrl}
//           className="block w-full text-center py-2 px-3 rounded-md text-xs sm:text-sm font-semibold border bg-primary/5 text-primary border-primary/40 hover:bg-primary hover:text-white transition-all duration-200"
//         >
//           View Product
//         </Link>
//       </div>
//     </article>
//   );
// };

// export default ProductItem;