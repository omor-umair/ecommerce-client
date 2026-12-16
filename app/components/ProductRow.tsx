import React from "react";
import ProductSlider from "@/app/components/ProductSlider";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";
import type { ProductItemType } from "@/app/page";

export interface ProductRowProps {
  title: string;
  link: string;
  typedProducts: ProductItemType[];
}

const ProductRow = ({ title, link, typedProducts }: ProductRowProps) => {
  return (
    <section>
      <div className="w-full m-auto md:container px-3 sm:px-5 md:px-3 my-8">
        <div className="flex flex-wrap sm:flex-row sm:items-center justify-between mb-6 gap-4">
          <div>
            <h2 className="text-xl lg:text-2xl font-bold text-gray-700">
              {title}
            </h2>
          </div>
          <Link
            href={link}
            className="text-sm font-semibold text-gray-600 hover:text-gray-400 flex items-center gap-2 transition-colors duration-200 self-start sm:self-auto group"
          >
            View All
            <span className="text-md leading-none group-hover:text-primary transition-transform duration-300 group-hover:translate-x-1.5">
              <FaArrowRightLong />
            </span>
          </Link>
        </div>
        <ProductSlider items={typedProducts} />
      </div>
    </section>
  );
};

export default ProductRow;
