'use client';

import React from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';

// Swiper CSS ইমপোর্ট
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import Image from 'next/image';




const slidesData = [
  {
    id: 1,
    image: '/img-slide-5.avif',
    link: '/products',
    alt: 'Grocery Collection',
  },
  {
    id: 2,
    image: '/img-slide-2.jpg',
    link: '/products',
    alt: 'Fresh Foods Brand',
  },
  {
    id: 3,
    image: '/img-slide-7.avif',
    link: '/products',
    alt: 'Fashion & Apparel Category',
  },
  {
    id: 4,
    image: '/img-slide-8.avif',
    link: '/products',
    alt: 'Nestle Brand',
  },
  {
    id: 5,
    image: '/img-slide-1.jpg',
    link: '/products',
    alt: 'Samsung Brand',
  },
  {
    id: 6,
    image: '/img-slide-6.avif',
    link: '/products',
    alt: 'Organic Honey Product',
  },
  {
    id: 7,
    image: '/img-slide-7.avif',
    link: '/products',
    alt: 'Fashion & Apparel Category',
  },
  {
    id: 8,
    image: '/img-slide-4.avif',
    link: '/products',
    alt: 'Electronics Category',
  },
  {
    id: 9,
    image: '/img-slide-9.avif',
    link: '/products',
    alt: 'Organic Green Tea Product',
  },
  {
    id: 10,
    image: '/img-slide-10.avif',
    link: '/products',
    alt: 'Home & Kitchen Category',
  },
  {
    id: 11,
    image: '/img-slide-11.avif',
    link: '/products',
    alt: 'Organic Farms Brand',
  },
];
// const slidesData = [
//   {
//     id: 1,
//     image: '/img-slide-5.avif',
//     link: '/brand/samsung-store',
//     alt: 'Grocery Collection',
//   },
//   {
//     id: 2,
//     image: '/img-slide-2.jpg',
//     link: '/brand/fresh-foods',
//     alt: 'Fresh Foods Brand',
//   },
//   {
//     id: 3,
//     image: '/img-slide-7.avif',
//     link: '/category/fashion-apparel',
//     alt: 'Fashion & Apparel Category',
//   },
//   {
//     id: 4,
//     image: '/img-slide-8.avif',
//     link: '/brand/nestle-official',
//     alt: 'Nestle Brand',
//   },
//   {
//     id: 5,
//     image: '/img-slide-1.jpg',
//     link: '/category/groceries',
//     alt: 'Samsung Brand',
//   },
//   {
//     id: 6,
//     image: '/img-slide-6.avif',
//     link: '/products/organic-honey',
//     alt: 'Organic Honey Product',
//   },
//   {
//     id: 7,
//     image: '/img-slide-7.avif',
//     link: '/category/fashion-apparel',
//     alt: 'Fashion & Apparel Category',
//   },
//   {
//     id: 8,
//     image: '/img-slide-4.avif',
//     link: '/category/electronics',
//     alt: 'Electronics Category',
//   },
//   {
//     id: 9,
//     image: '/img-slide-9.avif',
//     link: '/products/organic-green-tea',
//     alt: 'Organic Green Tea Product',
//   },
//   {
//     id: 10,
//     image: '/img-slide-10.avif',
//     link: '/category/home-kitchen',
//     alt: 'Home & Kitchen Category',
//   },
//   {
//     id: 11,
//     image: '/img-slide-11.avif',
//     link: '/brand/local-organic-farms',
//     alt: 'Organic Farms Brand',
//   },
// ];




const HomeSlider = () => {
  return (
    <div className="w-98% sm:w-97% mx-4 md:mx-auto rounded-xl md:container my-3">
      <Swiper 
        modules={[Navigation, Autoplay, Pagination]} 

        loop={true} 
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }} 
        navigation={true}
        pagination={{ clickable: true }}
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 10 },
          768: { slidesPerView: 1, spaceBetween: 20 },
          1024: { slidesPerView: 1, spaceBetween: 30 },
        }}
        className="mySwiper w-full h-[270px] md:h-[320px] lg:h-[400px] xl:h-[480px] rounded-xl overflow-hidden shadow-sm m-auto"
      >
        {slidesData.map((slide) => (
        <SwiperSlide key={slide.id} className="relative w-full h-full">
          <Link href={slide.link} className="block w-full h-full relative">
              <Image 
                src={slide.image} 
                alt={slide.alt} 
                fill 
                className="object-cover w-full h-full"
                priority={slide.id === 1} // প্রথম ইমেজটি দ্রুত লোড হওয়ার জন্য
              />
            </Link>
        </SwiperSlide>
      ))}
      </Swiper>
    </div>
  );
};

export default HomeSlider;












// "use client";

// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Autoplay, Pagination } from "swiper/modules";

// // Swiper CSS ইমপোর্ট
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// const slidesData = [
//   {
//     id: 1,
//     image: "/img-slide-5.avif",
//     link: "/brand/samsung-store",
//     alt: "Grocery Collection",
//   },
//   {
//     id: 2,
//     image: "/img-slide-2.jpg",
//     link: "/brand/fresh-foods",
//     alt: "Fresh Foods Brand",
//   },
//   {
//     id: 3,
//     image: "/img-slide-7.avif",
//     link: "/category/fashion-apparel",
//     alt: "Fashion & Apparel Category",
//   },
//   {
//     id: 4,
//     image: "/img-slide-8.avif",
//     link: "/brand/nestle-official",
//     alt: "Nestle Brand",
//   },
//   {
//     id: 5,
//     image: "/img-slide-1.jpg",
//     link: "/category/groceries",
//     alt: "Samsung Brand",
//   },
//   {
//     id: 6,
//     image: "/img-slide-6.avif",
//     link: "/products/organic-honey",
//     alt: "Organic Honey Product",
//   },
//   {
//     id: 7,
//     image: "/img-slide-7.avif",
//     link: "/category/fashion-apparel",
//     alt: "Fashion & Apparel Category",
//   },
//   {
//     id: 8,
//     image: "/img-slide-4.avif",
//     link: "/category/electronics",
//     alt: "Electronics Category",
//   },
//   {
//     id: 9,
//     image: "/img-slide-9.avif",
//     link: "/products/organic-green-tea",
//     alt: "Organic Green Tea Product",
//   },
//   {
//     id: 10,
//     image: "/img-slide-10.avif",
//     link: "/category/home-kitchen",
//     alt: "Home & Kitchen Category",
//   },
//   {
//     id: 11,
//     image: "/img-slide-11.avif",
//     link: "/brand/local-organic-farms",
//     alt: "Organic Farms Brand",
//   },
// ];

// const wrapperClasses =
//   "w-98% sm:w-97% mx-4 md:mx-auto rounded-xl md:container my-3";
// const sliderClasses =
//   "mySwiper w-full h-[270px] md:h-[320px] lg:h-[400px] xl:h-[480px] rounded-xl overflow-hidden shadow-sm m-auto";

// const HomeSlider = () => {
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   if (!mounted) {
//     return (
//       <div className={wrapperClasses}>
//         <div className={`${sliderClasses} relative bg-gray-100`}>
//           <Link
//             href={slidesData[0].link}
//             className="block w-full h-full relative"
//           >
//             <Image
//               src={slidesData[0].image}
//               alt={slidesData[0].alt}
//               fill
//               priority
//               className="object-cover w-full h-full"
//             />
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={wrapperClasses}>
//       <Swiper
//         modules={[Navigation, Autoplay, Pagination]}
//         loop={true}
//         autoplay={{
//           delay: 3500,
//           disableOnInteraction: false,
//         }}
//         navigation={true}
//         pagination={{ clickable: true }}
//         breakpoints={{
//           320: { slidesPerView: 1, spaceBetween: 10 },
//           768: { slidesPerView: 1, spaceBetween: 20 },
//           1024: { slidesPerView: 1, spaceBetween: 30 },
//         }}
//         className={sliderClasses}
//       >
//         {slidesData.map((slide) => (
//           <SwiperSlide key={slide.id} className="relative w-full h-full">
//             <Link href={slide.link} className="block w-full h-full relative">
//               <Image
//                 src={slide.image}
//                 alt={slide.alt}
//                 fill
//                 className="object-cover w-full h-full"
//                 priority={slide.id === 1}
//               />
//             </Link>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default HomeSlider;