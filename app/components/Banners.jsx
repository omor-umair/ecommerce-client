'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import BannerItem from '@/app/components/BannerItem';

const promoBannersData = [
  {
    id: 1,
    badge: 'Only This Week',
    title: 'We provide you the best quality products',
    subtitle: 'A family place for grocery',
    ctaText: 'Shop Now',
    link: '/products',
    // link: '/category/groceries',
    mainImage: '/product/lemon_juice_banner.png',
    mainAlt: 'Fresh juice bottle',
    bgClass: 'bg-[#f4f4f2]',
    floatingItems: [
      {
        id: 'lemon-1',
        src: '/product/lemon_slice.png',
        alt: 'Lemon slice',
        className: 'w-15 h-15 sm:w-15 sm:h-15 top-3 right-[35%] animate-float-slow',
      },
      {
        id: 'leaf-1',
        src: '/product/leaf-lemon.webp',
        alt: 'Lemon leaf',
        className: 'w-15 h-15 sm:w-15 sm:h-15 bottom-3 right-[33%] animate-float-reverse',
      },
      {
        id: 'leaf-2',
        src: '/product/image-3.png',
        alt: 'Lemon leaf',
        // className: 'w-14 h-14 sm:w-14 sm:h-14 bottom-3 md:right-[55%] right-[50%] animate-float-tilt',
        className: 'w-15 h-15 lg:bottom-3 md:bottom-6 bottom-3 lg:right-[56%] right-[50%] animate-float-tilt',
      },
    ],
  },
  {
    id: 2,
    badge: 'Only This Week',
    title: 'We make your grocery shopping more exciting',
    subtitle: 'Shine the morning...',
    ctaText: 'Shop Now',
    // link: '/category/biscuits-snacks',
    link: '/products',
    mainImage: '/product/popcorn-bag-2.png',
    mainAlt: 'Cheese popcorn bag',
    bgClass: 'bg-[#f4f4f2]',
    floatingItems: [
      {
        id: 'popcorn-1',
        src: '/product/single_popcorn_2.png',
        alt: 'Single popcorn',
        className: 'w-15 h-15 sm:w-15 sm:h-15 top-3 right-[35%] animate-float-slow',
        // className: 'w-10 h-7 sm:w-10 sm:h-10 top-3 right-[35%] animate-float-slow',
      },
      {
        id: 'popcorn-2',
        src: '/product/single_popcorn_1.png',
        alt: 'Single popcorn kernel',
        className: 'w-15 h-15 sm:w-15 sm:h-15 bottom-3 right-[33%] animate-float-reverse',
        // className: 'w-10 h-10 sm:w-10 sm:h-10 bottom-3 right-[32%] animate-float-reverse',
      },
      {
        id: 'popcorn-3',
        src: '/product/popcorn-3.png',
        alt: 'Single popcorn kernel',
        
        className: 'w-15 h-15 lg:bottom-3 md:bottom-6 bottom-3 lg:right-[56%] right-[50%] animate-float-tilt',
        // className: 'w-14 h-14 sm:w-14 sm:h-14 bottom-3 md:right-[55%] right-[50%] animate-float-tilt',
      },
    ],
  },
  {
    id: 3,
    badge: 'Only This Week',
    title: 'The one supermarket that saves your money',
    subtitle: 'Breakfast made better',
    ctaText: 'Shop Now',
    // link: '/category/fruits-vegetables',
    link: '/products',
    mainImage: '/product/fruits-main.png',
    mainAlt: 'Fresh fruits collection',
    bgClass: 'bg-[#f4f4f2]',
    floatingItems: [
      {
        id: 'fruit-leaf-1',
        src: '/product/leaf-apple.png',
        alt: 'Fresh leaf',
        className: 'w-15 h-15 sm:w-15 sm:h-15 top-3 right-[40%] animate-float-slow',
      },
      {
        id: 'fruit-item-2',
        src: '/product/fruits_2.png',
        alt: 'Fresh fruit piece',
        className: 'w-15 h-15 sm:w-15 sm:h-15 bottom-3 right-[33%] animate-float-reverse',
      },
     {
        id: 'fruit-item-3',
        src: '/product/papy.png',
        alt: 'Single popcorn kernel',
        className: 'w-20 h-20 :w-20 sm:h-20 lg:bottom-3 md:bottom-6 bottom-3 lg:right-[56%] right-[50%] animate-float-tilt',
      },
    ],
  },
];

const Banners = () => {
  return (
    <section
      aria-label="Weekly promotional banners"
      className="w-full m-auto md:container px-3 sm:px-5 md:px-3 my-6"
    >
      <Swiper
        modules={[Navigation, Pagination, Autoplay, Keyboard]}
        spaceBetween={16}
        slidesPerView={1.15}
        grabCursor={true}
        keyboard={{ enabled: true, onlyInViewport: true }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: true,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        breakpoints={{
          480: { slidesPerView: 1.25, spaceBetween: 16 },
          640: { slidesPerView: 2, spaceBetween: 18 },
          1024: { slidesPerView: 3, spaceBetween: 20 },
        }}
        className="w-full pb-8"
      >
        {promoBannersData.map((banner) => (
          <SwiperSlide key={banner.id} className="h-auto">
            <BannerItem banner={banner} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Banners;










// 'use client';

// import React from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation, Pagination, Autoplay, Keyboard } from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';
// import BannerItem from '@/app/components/BannerItem';

// const promoBannersData = [
//   {
//     id: 1,
//     badge: 'Only This Week',
//     title: 'We provide you the best quality products',
//     subtitle: 'A family place for grocery',
//     ctaText: 'Shop Now',
//     link: '/category/groceries',
//     mainImage: '/product/lemon_juice_banner.png',
//     mainAlt: 'Fresh juice bottle',
//     bgClass: 'bg-[#f4f4f2]',
//     floatingItems: [
//       {
//         id: 'lemon-1',
//         src: '/product/lemon_slice.png',
//         alt: 'Lemon slice',
//         className: 'w-9 h-9 sm:w-11 sm:h-11 top-3 right-[34%] animate-float-slow',
//       },
//       {
//         id: 'leaf-1',
//         src: '/product/leaf-lemon.webp',
//         alt: 'Lemon leaf',
//         className: 'w-6 h-6 sm:w-8 sm:h-8 bottom-3 right-[32%] animate-float-reverse'
//         // className: 'w-8 h-8 sm:w-10 sm:h-10 bottom-3 right-[38%] animate-float-reverse',
//       },
//       {
//         id: 'leaf-2',
//         src: '/product/lemon-3.jpg',
//         alt: 'Lemon leaf',
//         className: 'w-14 h-14 sm:w-14 sm:h-10 left-3 top-[38%] animate-float-reverse',
//       },
//     ],
//   },
//   {
//     id: 2,
//     badge: 'Only This Week',
//     title: 'We make your grocery shopping more exciting',
//     subtitle: 'Shine the morning...',
//     ctaText: 'Shop Now',
//     link: '/category/biscuits-snacks',
//     mainImage: '/product/popcorn-bag-2.png',
//     mainAlt: 'Cheese popcorn bag',
//     bgClass: 'bg-[#f4f4f2]',
//     floatingItems: [
//       {
//         id: 'popcorn-1',
//         src: '/product/single_popcorn_1.png',
//         alt: 'Single popcorn',
//         className: 'w-7 h-7 sm:w-9 sm:h-9 top-3 right-[35%] animate-float-slow',
//       },
//       {
//         id: 'popcorn-2',
//         src: '/product/single_popcorn_2.png',
//         alt: 'Single popcorn kernel',
//         className: 'w-6 h-6 sm:w-8 sm:h-8 bottom-3 right-[32%] animate-float-reverse',
//       },
//       {
//         id: 'popcorn-3',
//         src: '/product/single_popcorn_2.png',
//         alt: 'Single popcorn kernel',
//         className: 'w-8 h-8 sm:w-10 sm:h-10 left-3 top-[36%] animate-float-slow',
//         // className: 'w-6 h-6 sm:w-8 sm:h-8 bottom-4 right-[37%] animate-float-reverse',
//       },
//     ],
//   },
//   {
//     id: 3,
//     badge: 'Only This Week',
//     title: 'The one supermarket that saves your money',
//     subtitle: 'Breakfast made better',
//     ctaText: 'Shop Now',
//     link: '/category/fruits-vegetables',
//     mainImage: '/product/fruits-main.png',
//     mainAlt: 'Fresh fruits collection',
//     bgClass: 'bg-[#f4f4f2]',
//     floatingItems: [
//       {
//         id: 'fruit-leaf-1',
//         src: '/product/leaf-apple.png',
//         alt: 'Fresh leaf',
//         className: 'w-8 h-8 sm:w-10 sm:h-10 top-3 right-[34%] animate-float-reverse',
//       },
//       {
//         id: 'fruit-item-2',
//         src: '/product/fruits_2.png',
//         alt: 'Fresh fruit piece',
//         className: 'w-8 h-8 sm:w-10 sm:h-10 bottom-3 right-[36%] animate-float-slow',
//       },
//       {
//         id: 'fruit-item-3',
//         src: '/product/fruits_2.png',
//         alt: 'Fresh fruit piece',
//         className: 'w-8 h-8 sm:w-10 sm:h-10 left-3 top-[36%] animate-float-slow',
//       },
//     ],
//   },
// ];

// const Banners = () => {
//   return (
//     <section
//       aria-label="Weekly promotional banners"
//       className="w-full m-auto md:container px-3 sm:px-5 md:px-3 my-6"
//     >
//       <Swiper
//         modules={[Navigation, Pagination, Autoplay, Keyboard]}
//         spaceBetween={16}
//         slidesPerView={1.15}
//         grabCursor={true}
//         keyboard={{ enabled: true, onlyInViewport: true }}
//         autoplay={{
//           delay: 4000,
//           disableOnInteraction: true,
//           pauseOnMouseEnter: true,
//         }}
//         pagination={{
//           clickable: true,
//           dynamicBullets: true,
//         }}
//         breakpoints={{
//           480: { slidesPerView: 1.25, spaceBetween: 16 },
//           640: { slidesPerView: 2, spaceBetween: 18 },
//           1024: { slidesPerView: 3, spaceBetween: 20 },
//         }}
//         className="w-full pb-8"
//       >
//         {promoBannersData.map((banner) => (
//           <SwiperSlide key={banner.id} className="h-auto">
//             <BannerItem banner={banner} />
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </section>
//   )
// }

// export default Banners