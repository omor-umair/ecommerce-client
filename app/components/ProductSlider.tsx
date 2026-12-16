'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import ProductItem from '@/app/components/ProductItem';
import productsData from '@/app/data/products.json';
import type { ProductItemType } from '@/app/page';

export interface ProductSliderProps {
  items?: ProductItemType[];
  renderItem?: (item: ProductItemType, index: number) => React.ReactNode;
}

const defaultProducts = productsData as ProductItemType[];

const ProductSlider = ({
  items = defaultProducts,
  renderItem,
}: ProductSliderProps) => {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <Swiper
      modules={[Navigation, Pagination, Keyboard]}
      spaceBetween={14}
      slidesPerView={2.15}
      grabCursor={true}
      keyboard={{ enabled: true, onlyInViewport: true }}
      breakpoints={{
        480: { slidesPerView: 2.5, spaceBetween: 14 },
        640: { slidesPerView: 3.2, spaceBetween: 16 },
        768: { slidesPerView: 4.2, spaceBetween: 16 },
        1024: { slidesPerView: 5.2, spaceBetween: 16 },
        1280: { slidesPerView: 6, spaceBetween: 16 },
      }}
      className="w-full py-1"
    >
      {items.map((item, index) => (
        <SwiperSlide key={item.id ?? index} className="h-auto">
          {renderItem ? renderItem(item, index) : <ProductItem product={item} />}
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ProductSlider;