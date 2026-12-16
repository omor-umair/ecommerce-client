import React from "react";
import { notFound } from "next/navigation";
import productsData from "@/app/data/products_2.json";
import ProductDetails from "@/app/components/ProductDetails";

const page = async ({ params }) => {
  const { id } = await params;
  const list = Array.isArray(productsData) ? productsData : [];

  const product = list.find((item) => String(item?.id) === String(id));

  if (!product) {
    notFound();
  }

  return <ProductDetails key={product.id} product={product} />;
};

export default page;













// import React, { Suspense } from "react";
// import { notFound } from "next/navigation";
// import {
//   getShopProductById,
//   getRelatedProducts,
// } from "@/features/shop/shopProductsService";
// import ProductDetails from "@/app/components/ProductDetails";

// const ProductContent = async ({ params }) => {
//   const { id } = await params;
//   const product = await getShopProductById(id);
//   if (!product || product.status === "Out of Stock") {
//     notFound();
//   }
//   const related = await getRelatedProducts(product);
//   return (
//     <ProductDetails
//       key={product.id}
//       product={product}
//       relatedProducts={related}
//     />
//   );
// };

// const ProductDetailsFallback = () => (
//   <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start animate-pulse">
//     <div className="lg:col-span-5 space-y-4">
//       <div className="aspect-square w-full bg-gray-100 border border-gray-200 rounded-md" />
//       <div className="flex gap-3">
//         <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-sm" />
//         <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-sm" />
//         <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-sm" />
//       </div>
//     </div>
//     <div className="lg:col-span-7 space-y-4">
//       <div className="h-7 w-3/4 bg-gray-100 rounded" />
//       <div className="h-4 w-1/2 bg-gray-100 rounded" />
//       <div className="h-6 w-1/3 bg-gray-100 rounded" />
//       <div className="h-24 w-full bg-gray-100 rounded" />
//       <div className="h-11 w-44 bg-gray-100 rounded-sm" />
//     </div>
//   </div>
// );

// export default function ProductDetailsPage({ params }) {
//   return (
//     <Suspense fallback={<ProductDetailsFallback />}>
//       <ProductContent params={params} />
//     </Suspense>
//   );
// }