'use client';

import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import Link from 'next/link';
import { FiChevronDown } from 'react-icons/fi';

// SSR-নিরাপদ useLayoutEffect
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const allNavItems = [
  { name: 'Home', href: '/' },
  { name: 'Fruits & Vegetables', href: '/category/fruits-vegetables' },
  { name: 'Meats & Seafood', href: '/category/meats-seafood' },
  { name: 'Breakfast & Dairy', href: '/category/breakfast-dairy' },
  { name: 'Breads & Bakery', href: '/category/breads-bakery' },
  { name: 'Beverages', href: '/category/beverages' },
  { name: 'Frozen Foods', href: '/category/frozen-foods' },
  { name: 'Biscuits & Snacks', href: '/category/biscuits-snacks' },
  { name: 'Grocery & Staples', href: '/category/grocery-staples' },
  { name: 'Household', href: '/category/household' },
  { name: 'Baby Care', href: '/category/baby-care' },
  { name: 'Pet Care', href: '/category/pet-care' },
];

const Nav = () => {
  const [visibleCount, setVisibleCount] = useState(allNavItems.length);
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  const containerRef = useRef(null);
  const measureListRef = useRef(null);
  const dropdownRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    const measureList = measureListRef.current;
    if (!container || !measureList) return;

    const calculateVisibleItems = () => {
      const availableWidth = container.clientWidth;
      const items = Array.from(measureList.children);
      const itemWidths = items.map((item) => item.getBoundingClientRect().width);
      const gap = parseFloat(getComputedStyle(measureList).columnGap) || 0;
      const moreWidth = 80;

      const totalWidth =
        itemWidths.reduce((total, width) => total + width, 0) +
        gap * (itemWidths.length - 1);

      if (totalWidth <= availableWidth) {
        setVisibleCount(allNavItems.length);
        return;
      }

      let usedWidth = 0;
      let count = 0;
      for (const width of itemWidths) {
        const nextWidth = usedWidth + (count > 0 ? gap : 0) + width;
        if (nextWidth + gap + moreWidth > availableWidth) break;
        usedWidth = nextWidth;
        count++;
      }
      setVisibleCount(count);
      setIsMoreOpen(false);
    };

    const observer = new ResizeObserver(calculateVisibleItems);
    observer.observe(container);
    calculateVisibleItems();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsMoreOpen(false);
      }
    };
    const onEscape = (e) => {
      if (e.key === 'Escape') setIsMoreOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  const visibleItems = allNavItems.slice(0, visibleCount);
  const hiddenItems = allNavItems.slice(visibleCount);

  return (
    <nav className="relative z-50 border-b border-gray-100 bg-white">
      <div ref={containerRef} className="relative mx-auto flex w-full max-w-7xl items-center">
        {/* Hidden measurement list */}
        <ul
          ref={measureListRef}
          aria-hidden="true"
          className="invisible pointer-events-none absolute left-0 top-0 flex w-max items-center gap-5 whitespace-nowrap text-sm font-medium"
        >
          {allNavItems.map((item) => (
            <li key={item.href}>{item.name}</li>
          ))}
        </ul>

        {/* Visible navigation — removed flex-1, reduced gap */}
        <ul className="flex min-w-fit w-auto items-center gap-6 whitespace-nowrap py-3 text-sm font-medium text-gray-700">
          {visibleItems.map((item) => (
            <li key={item.href} className="shrink">
              <Link href={item.href} className="transition-colors hover:text-primary">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* More dropdown — ml-4 keeps a small gap from nav */}
        {hiddenItems.length > 0 && (
          <div ref={dropdownRef} className="relative w-auto pl-3 ml-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsMoreOpen((prev) => !prev)}
              aria-expanded={isMoreOpen}
              className="flex items-center cursor-pointer gap-1 whitespace-nowrap py-3 text-sm font-semibold text-gray-700 hover:text-primary"
            >
              More ({hiddenItems.length})
              <FiChevronDown className={`transition-transform duration-200 ${isMoreOpen ? 'rotate-180' : ''}`} />
            </button>

            {isMoreOpen && (
              <div className="absolute right-0 top-full  z-50 mt-1 w-56 rounded-lg border border-gray-100 bg-white py-2 shadow-xl">
                <ul className="flex flex-col text-sm text-gray-700">
                  {hiddenItems.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setIsMoreOpen(false)}
                        className="block px-5 py-2.5 font-medium transition-colors hover:bg-gray-50 hover:text-primary"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Nav;













