import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ui/ProductCard';
import { getFeaturedProducts, getBestSellers } from '../data/products';

export const Home = () => {
  const featuredProducts = getFeaturedProducts();
  const bestSellers = getBestSellers();

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[400px] md:h-[600px] flex items-center justify-between overflow-hidden bg-gray-50 group mx-4 sm:mx-10 mt-10 mb-10">
        <div className="z-10 pl-8 md:pl-12 max-w-lg">
          <span className="text-[10px] uppercase tracking-[0.4em] text-gray-400 mb-4 block">
            New Collection
          </span>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-[0.9] mb-6 text-black">
            Arlo<br />Boudha
          </h1>
          <p className="text-sm text-gray-600 mb-8 max-w-xs leading-relaxed">
            Redefining streetwear in the heart of Kathmandu. Minimalist essentials.
          </p>
          <div className="flex items-center space-x-6">
            <Link to="/shop">
              <Button variant="primary">
                Shop Now
              </Button>
            </Link>
            <Link to="/about" className="text-[10px] text-black font-bold uppercase tracking-widest border-b border-black pb-1 transition-opacity hover:opacity-50">
              Our Story
            </Link>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-full md:w-1/2 h-full bg-gray-200 flex flex-col justify-center opacity-20 md:opacity-100 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1523395553-05b184ebaa96?q=80&w=2000&auto=format&fit=crop"
            alt="Hero Background"
            className="w-full h-full object-cover mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-gray-50"></div>
          <div className="hidden md:block absolute bottom-8 right-8 text-[10px] uppercase tracking-widest opacity-40 font-bold" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
            Boudha Stupa District // 27.72° N
          </div>
        </div>
      </section>

      {/* Featured Marquee */}
      <div className="bg-black text-white py-4 overflow-hidden flex whitespace-nowrap mx-4 sm:mx-10">
        <motion.div 
          animate={{ x: [0, -1000] }} 
          transition={{ repeat: Infinity, ease: 'linear', duration: 20 }}
          className="flex space-x-8 items-center text-[10px] font-bold tracking-widest uppercase"
        >
          {Array(10).fill('Free shipping in Nepal on orders over NPR 5000').map((text, i) => (
            <span key={i} className="flex items-center space-x-8">
              <span>{text}</span>
              <span className="w-1 h-1 bg-white rounded-full" />
            </span>
          ))}
        </motion.div>
      </div>

      {/* Featured Products */}
      <section className="py-16 md:py-20 px-4 sm:px-10 w-full">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-bold uppercase tracking-tight text-black">New Arrivals</h2>
          <Link to="/shop" className="text-[10px] uppercase tracking-widest text-gray-400 hover:text-black transition-colors font-bold">
            View All Products &rarr;
          </Link>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Campaign Banner */}
      <section className="relative h-[480px] bg-gray-50 flex items-center mx-4 sm:mx-10 mb-10 overflow-hidden">
        <div className="w-1/2 h-full hidden md:block">
           <img
            src="https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=1000&auto=format&fit=crop"
            alt="Campaign"
            className="w-full h-full object-cover grayscale mix-blend-multiply opacity-80"
          />
        </div>
        <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-20 flex flex-col justify-center bg-gray-100 text-black h-full">
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-6 leading-none">
            The Core<br/>Collection
          </h2>
          <p className="text-sm text-gray-600 mb-8 max-w-sm leading-relaxed">
            Built for the everyday. Premium materials, relaxed fits, and a design philosophy rooted in simplicity.
          </p>
          <Link to="/shop?category=Essentials">
            <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">Shop Essentials</Button>
          </Link>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 md:py-20 px-4 sm:px-10 w-full">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-bold uppercase tracking-tight text-black">Best Sellers</h2>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

    </div>
  );
};
