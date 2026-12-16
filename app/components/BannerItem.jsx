'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaArrowRightLong } from 'react-icons/fa6';

const sanitizePath = (path) => {
  if (!path || typeof path !== 'string' || !path.startsWith('/')) {
    return '/products';
  }
  return path;
};

const safeImagePath = (imgPath, fallback = '/banners/placeholder.png') => {
  if (typeof imgPath === 'string' && imgPath.startsWith('/')) {
    return imgPath;
  }
  return fallback;
};

const BannerItem = ({ banner }) => {
  if (!banner) return null;

  const safeLink = sanitizePath(banner.link);
  const mainImg = safeImagePath(banner.mainImage);
  const topPadding = banner.topPaddingClass || 'pt-0';

  return (
    <div
      className={`relative h-55 md:h-60 rounded-xl overflow-hidden border border-gray-200/80 ${
        banner.bgClass || 'bg-[#f4f4f2]'
      } flex items-center px-5 sm:px-6 py-4 transition-all duration-300 hover:border-primary/50 hover:shadow-sm`}
    >
      {/* বামপাশের টেক্সট ও বাটন */}
      <div className="relative z-20 max-w-[65%] sm:max-w-[60%] flex flex-col justify-center gap-7 h-full">
        <div>
          <span className="inline-block text-xs md:text-sm font-semibold text-[#ea580c] mb-1">
            {banner.badge}
          </span>
          <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 leading-snug line-clamp-2">
            {banner.title}
          </h3>
          <p className="text-xs md:text-sm text-gray-500 mt-1 line-clamp-1">
            {banner.subtitle}
          </p>
        </div>

        <div className="mt-3">
          <Link
            href={safeLink}
            className="inline-flex items-center gap-1.5 hover:bg-[#f4f4f2] hover:text-gray-700 bg-primary text-white text-xs font-semibold px-3.5 md:px-5 py-2.5 rounded-full shadow-2xs border border-primary hover:border-primary/70 transition-colors"
          >
            <span>{banner.ctaText || 'Shop Now'}</span>
            <span aria-hidden="true">
              <FaArrowRightLong />
            </span>
          </Link>
        </div>
      </div>

      {/* ফ্লোটিং ও ডেকোরেটিভ আইটেমগুলো (পজিশন ও সাইজ item.className থেকে আসবে) */}
      {Array.isArray(banner.floatingItems) &&
        banner.floatingItems.map((item, index) => (
          <div
            key={item.id ?? index}
            className={`pointer-events-none absolute select-none z-10 ${
              item.className || 'w-8 h-8 sm:w-10 sm:h-10 top-3 right-[34%] animate-float-reverse'
            }`}
          >
            <Image
              src={safeImagePath(item.src)}
              alt={item.alt || 'Floating item'}
              fill
              sizes="128px"
              className="object-contain"
            />
          </div>
        ))}

      {/* একদম ডানে (right-0) ও কাস্টম টপ প্যাডিংসহ মেইন ইমেজ */}
      <Link
        href={safeLink}
        aria-label={banner.title}
        className={`absolute right-0 top-0 bottom-0 z-10 w-[50%] ${topPadding}`}
      >
        <div className="relative w-full h-full">
          <Image
            src={mainImg}
            alt={banner.mainAlt || banner.title}
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 20vw"
            className="object-contain object-right"
          />
        </div>
      </Link>
    </div>
  );
};

export default BannerItem;











// 'use client';

// import React from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { FaArrowRightLong } from "react-icons/fa6";


// const sanitizePath = (path) => {
//   if (!path || typeof path !== 'string' || !path.startsWith('/')) {
//     return '/products';
//   }
//   return path;
// };

// const safeImagePath = (imgPath, fallback = '/banners/placeholder.png') => {
//   if (typeof imgPath === 'string' && imgPath.startsWith('/')) {
//     return imgPath;
//   }
//   return fallback;
// };

// const BannerItem = ({ banner }) => {
//   if (!banner) return null;

//   const safeLink = sanitizePath(banner.link);
//   const mainImg = safeImagePath(banner.mainImage);
//   const topPadding = banner.topPaddingClass || 'pt-0';

//   return (
//     <div
//       className={`relative h-[185px] sm:h-[205px] rounded-xl overflow-hidden border border-gray-200/80 ${
//         banner.bgClass || 'bg-[#f4f4f2]'
//       } flex items-center px-5 sm:px-6 py-4 transition-all duration-300 hover:border-primary/50 hover:shadow-sm`}
//     >
//       {/* বামপাশের টেক্সট ও বাটন */}
//       <div className=" z-20 max-w-[60%] sm:max-w-[58%] flex flex-col justify-between h-full">
//         <div>
//           <span className="inline-block text-[11px] sm:text-xs font-semibold text-[#ea580c] mb-1">
//             {banner.badge}
//           </span>
//           <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug line-clamp-2">
//             {banner.title}
//           </h3>
//           <p className="text-xs text-gray-500 mt-1 line-clamp-1">
//             {banner.subtitle}
//           </p>
//         </div>

//         <div className="mt-3">
//           <Link
//             href={safeLink}
//             className="inline-flex items-center gap-1.5 bg-white text-gray-800 hover:bg-primary hover:text-white text-xs font-semibold px-3.5 py-2 rounded-full shadow-2xs border border-gray-200/70 transition-colors"
//           >
//             <span>{banner.ctaText || 'Shop Now'}</span>
//             <span aria-hidden="true"><FaArrowRightLong /></span>
//           </Link>
//         </div>
//       </div>

//       {/* ফ্লোটিং অ্যানিমেটেড PNG আইটেমগুলো */}
//       {Array.isArray(banner.floatingItems) &&
//         banner.floatingItems.map((item) => (
//           <div
//             key={item.id ?? index}
//             className={`pointer-events-none absolute select-none z-10 w-8 h-8 sm:w-10 sm:h-10 top-3 right-[34%] animate-float-reverse
//                 ${
//               item.className || ''
//             }`
//         }
//           >
//             <Image
//               src={safeImagePath(item.src)}
//               alt={item.alt || 'Floating item'}
//               fill
//               sizes="64px"
//               className="object-contain"
//             />
//             {/* <Image
//               src={safeImagePath(item.src)}
//               alt={item.alt || 'Floating item'}
//               fill
//               sizes="64px"
//               className="object-contain"
//             />
//             <Image
//               src={safeImagePath(item.src)}
//               alt={item.alt || 'Floating item'}
//               fill
//               sizes="64px"
//               className="object-contain"
//             /> */}
//           </div>
//         ))}

//       {/* একদম ডানে (right-0) ও কাস্টম টপ প্যাডিংসহ মেইন ইমেজ */}
//       <Link
//         href={safeLink}
//         aria-label={banner.title}
//         className={`absolute right-0 top-0 bottom-0 z-10 w-[40%] sm:w-[42%] ${topPadding}`}
//       >
//         <div className="relative w-full h-full">
//           <Image
//             src={mainImg}
//             alt={banner.mainAlt || banner.title}
//             fill
//             sizes="(max-width: 640px) 42vw, (max-width: 1024px) 22vw, 15vw"
//             className="object-contain object-right"
//           />
//         </div>
//       </Link>
//     </div>
//   );
// };

// export default BannerItem;