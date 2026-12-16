'use client';

import React, { useMemo, useState } from 'react';
import { Box, Tabs, Tab } from '@mui/material';
import ProductSlider from '@/app/components/ProductSlider';
import ProductItem from '@/app/components/ProductItem';
import productsData from '@/app/data/products.json';

const productTabs = [
  { id: 'all', label: 'All Products' },
  { id: 'breads-bakery', label: 'Breads & Bakery' },
  { id: 'breakfast-dairy', label: 'Breakfast & Dairy' },
  { id: 'meats-seafood', label: 'Meats & Seafood' },
  { id: 'fruits-vegetables', label: 'Fruits & Vegetables' },
  { id: 'beverages', label: 'Beverages' },
  { id: 'frozen-foods', label: 'Frozen Foods' },
  { id: 'biscuits-snacks', label: 'Biscuits & Snacks' },
];

function a11yProps(index) {
  return {
    id: `popular-product-tab-${index}`,
    'aria-controls': `popular-product-tabpanel-${index}`,
  };
}

const PopularProducts = () => {
  const [value, setValue] = useState(0);

  const handleChange = (_event, newValue) => {
    setValue(newValue);
  };

  const activeCategoryId = productTabs[value]?.id ?? 'all';
  const isAllProducts = activeCategoryId === 'all';

  const filteredProducts = useMemo(() => {
    const list = Array.isArray(productsData) ? productsData : [];
    if (isAllProducts) return list;
    return list.filter((item) => item.category === activeCategoryId);
  }, [activeCategoryId, isAllProducts]);

  return (
    <section className="w-full m-auto md:container px-3 sm:px-5 md:px-3 my-8">
      {/* হেডার এবং MUI Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div className="shrink-0">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
            Popular Products
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Do not miss the current offers
          </p>
        </div>

        <Box className="w-full lg:w-auto lg:max-w-[68%] flex items-center justify-start lg:justify-end overflow-hidden">
          <Tabs
            value={value}
            onChange={handleChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            aria-label="Popular product categories tabs"
            sx={{
              minHeight: '42px',
              '& .MuiTabs-indicator': {
                backgroundColor: '#02B290',
                height: '2.5px',
                borderRadius: '2px',
              },
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.875rem',
                minHeight: '42px',
                px: 2,
                color: '#6b7280',
                '&.Mui-selected': {
                  color: '#02B290',
                  fontWeight: 600,
                },
              },
              '& .MuiTabs-scrollButtons': {
                color: '#4b5563',
                '&.Mui-disabled': {
                  opacity: 0.3,
                },
              },
            }}
          >
            {productTabs.map((tab, index) => (
              <Tab key={tab.id} label={tab.label} {...a11yProps(index)} />
            ))}
          </Tabs>
        </Box>
      </div>

      {/* TabPanel */}
      <div
        role="tabpanel"
        id={`popular-product-tabpanel-${value}`}
        aria-labelledby={`popular-product-tab-${value}`}
      >
        {filteredProducts?.length === 0 ? (
          <div className="text-center py-10 text-sm text-gray-500 bg-gray-50 rounded-xl border border-gray-200">
            No products found in this category.
          </div>
        ) : isAllProducts ? (
          /* All Products সিলেক্ট থাকলে: এক লাইনে হরিজেন্টাল স্লাইডার */
          <ProductSlider items={filteredProducts} />
        ) : (
          /* নির্দিষ্ট ক্যাটাগরি সিলেক্ট থাকলে: রেসপন্সিভ গ্রিড */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
            {filteredProducts.map((product) => (
              <ProductItem key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularProducts;