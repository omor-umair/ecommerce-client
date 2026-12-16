'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FaArrowRightLong } from "react-icons/fa6";

// Swiper CSS ইমপোর্ট
import 'swiper/css';
import 'swiper/css/navigation';

// মোট ১১টি ক্যাটাগরি ডেটা (রঙিন আইকন/ইমেজ সহ)
const categoriesData = [
  { id: 1, name: 'Fruits & Vegetables', icon: '/fruits.png', link: '/category/fruits-vegetables' },
  { id: 2, name: 'Meats & Seafood', icon: '/meat.png', link: '/category/meats-seafood' },
  { id: 3, name: 'Breakfast & Dairy', icon: '/dairy.png', link: '/category/breakfast-dairy' },
  { id: 4, name: 'Breads & Bakery', icon: '/bread1.png', link: '/category/breads-bakery' },
  { id: 5, name: 'Beverages', icon: '/drink.png', link: '/category/beverages' },
  { id: 6, name: 'Frozen Foods', icon: '/frozen-food.png', link: '/category/frozen-foods' },
  { id: 7, name: 'Biscuits & Snacks', icon: '/cookie.png', link: '/category/biscuits-snacks' },
  { id: 8, name: 'Grocery & Staples', icon: '/grocery.png', link: '/category/grocery-staples' },
  { id: 9, name: 'Personal Care', icon: '/facial-mask2.png', link: '/category/personal-care' },
  { id: 10, name: 'Household Needs', icon: '/cleaning-products.png', link: '/category/household-needs' },
  { id: 11, name: 'Baby Care', icon: '/baby-boy.png', link: '/category/baby-care' },
];
const catSlider = () => {
  return (
    // <div className="w-full px-5 lg:w-[96%] lg:mx-auto my-8">
    <div className="w-full px-5 md:container md:px-0 m-auto my-8">
      {/* হেডার সেকশন এবং View All Categories বাটন */}
      <div className="flex flex-wrap sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-gray-700">Top Categories</h2>
          <p className="text-sm text-gray-500 mt-0.5">New products with updated stocks</p>
        </div>

        {/* View All Categories বাটন */}
        <Link 
          href="/categories" 
          className="text-sm font-semibold text-primary hover:text-gray-500 flex items-center gap-1 transition-colors duration-200 self-start sm:self-auto group"
        >
          {/* View All Categories <span className="text-lg leading-none">&rarr;</span> */}
          View All Categories <span className="text-md leading-none group-hover:text-primary transition-transform duration-300 group-hover:translate-x-1.5"><FaArrowRightLong /></span>
        </Link>
      </div>

      {/* ক্যাটাগরি স্লাইডার */}
      <Swiper
        // modules={[Navigation]}
        // navigation={true}
        spaceBetween={15}
        // slidesPerView={2}
        grabCursor={true}
        breakpoints={{
          480: { slidesPerView: 5, spaceBetween: 10 },
          640: { slidesPerView: 7, spaceBetween: 15 },
          768: { slidesPerView: 8, spaceBetween: 15 },
          1024: { slidesPerView: 9, spaceBetween: 20 },
          1280: { slidesPerView: 10, spaceBetween: 20 },
        }}
        className="category-swiper py-2"
      >
        {categoriesData.map((cat) => (
          <SwiperSlide key={cat.id}>
            <Link 
              href={cat.link}
              className="group flex flex-col items-center justify-between p-4 bg-white border border-gray-200 rounded-md shadow-sm hover:shadow-md hover:border-primary transition-all duration-300 h-37.5 text-center"
            >
              <div className="relative w-16 h-16 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Image 
                  src={cat.icon} 
                  alt={cat.name} 
                  width={55} 
                  height={55} 
                  className="object-contain"
                />
              </div>

              <span className="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-primary transition-colors line-clamp-2">
                {cat.name}
              </span>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default catSlider