import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { products, Product } from '../data/products';
import { ProductCard } from '../components/ui/ProductCard';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';

export const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  
  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('newest');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const categories = ['All', 'Hoodies', 'T-Shirts', 'Pants', 'Essentials'];

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Filter
    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        // Assuming higher ID means newer for dummy data, or use isNew
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    return result;
  }, [category, sortBy]);

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="w-full px-4 sm:px-10 py-10 space-y-10">
      <div className="flex justify-between items-end mb-8">
        <h2 className="text-2xl font-bold uppercase tracking-tight">Shop Collection</h2>
      </div>

      {/* Mobile Filter Toggle */}
      <div className="md:hidden flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
        <button 
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="flex items-center text-[10px] font-bold uppercase tracking-widest text-gray-400"
        >
          <SlidersHorizontal size={14} className="mr-2" />
          Filters
        </button>
        <div className="relative">
           <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="appearance-none bg-transparent text-[10px] font-bold uppercase tracking-widest pr-8 py-1 focus:outline-none cursor-pointer text-gray-400"
          >
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low - High</option>
            <option value="price-high">Price: High - Low</option>
          </select>
          <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Filters Sidebar */}
        <aside className={`w-full md:w-48 flex-shrink-0 ${isFilterOpen ? 'block' : 'hidden md:block'}`}>
          <div className="mb-8">
            <h3 className="font-bold text-[10px] uppercase tracking-widest mb-4 border-b border-gray-100 pb-2 text-gray-400">Category</h3>
             <ul className="space-y-3 pt-2">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => handleCategoryChange(cat)}
                    className={`text-[10px] uppercase tracking-widest transition-colors font-bold ${
                      category === cat ? 'text-black' : 'text-gray-400 hover:text-black'
                    }`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden md:block mb-8">
             <h3 className="font-bold text-[10px] uppercase tracking-widest mb-4 border-b border-gray-100 pb-2 text-gray-400">Sort By</h3>
             <div className="relative pt-2">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full appearance-none bg-transparent text-[10px] font-bold uppercase tracking-widest border border-gray-100 py-3 px-3 focus:outline-none cursor-pointer rounded-none text-gray-500 hover:border-black transition-colors"
                >
                  <option value="newest">Newest Arrivals</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500" />
              </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredAndSortedProducts.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">No products found in this category.</p>
              <button 
                onClick={() => handleCategoryChange('All')}
                className="mt-4 text-[10px] uppercase tracking-widest font-bold border-b border-black pb-1 hover:text-gray-500 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {filteredAndSortedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
