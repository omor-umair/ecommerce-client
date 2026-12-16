import React, { Suspense } from "react";
import HomeSlider from "@/app/components/HomeSlider";
import Catslider from "@/app/components/Catslider";
import PopularProducts from "@/app/components/PopularProducts";
import Banners from "@/app/components/Banners";
import ProductRow from "@/app/components/ProductRow";
import products from "@/app/data/products.json";

export interface ProductItemType {
  id: number;
  title: string;
  image: string;
  category: string;
  rating: number;
  price: number;
  oldPrice: number;
  stock: number;
  isPopular: boolean;
  createdAt: string;
}

// ডাটাবেস বা API ফেচিং সিমুলেশন (page.tsx থেকে export করা হয়নি)
async function getProducts(): Promise<ProductItemType[]> {
  // await new Promise((resolve) => setTimeout(resolve, 3200));
  return products as ProductItemType[];
}

const ProductRowSkeleton = () => (
  <div className="my-6 space-y-3 animate-pulse">
    <div className="h-6 w-48 bg-gray-200 rounded-sm" />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div key={idx} className="h-64 bg-gray-100 rounded-md p-4" />
      ))}
    </div>
  </div>
);

// <Suspense>-এর ভেতরে চলার জন্য আলাদা async কম্পোনেন্ট
const ProductRowsStream = async () => {
  const typedProducts = await getProducts();

  return (
    <>
      <ProductRow
        typedProducts={typedProducts}
        title="Latest Products"
        // link="/latest-products"
        link="/products"
      />
      <ProductRow
        typedProducts={typedProducts}
        title="Featured Products"
        link="/products"
      />
      <ProductRow
        typedProducts={typedProducts}
        title="Breakfast & Dairy"
        link="/products"
      />
    </>
  );
};

export default function Home() {
  return (
    <main className="my-6 space-y-8">
      <HomeSlider />
      {/* <Catslider /> */}

      <Suspense fallback={<ProductRowSkeleton />}>
        <PopularProducts />
      </Suspense>

      <Banners />

      <Suspense fallback={<ProductRowSkeleton />}>
        <ProductRowsStream />
      </Suspense>
    </main>
  );
}