import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../data/products';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group flex flex-col"
    >
      <Link to={`/product/${product.id}`} className="relative bg-gray-100 aspect-[3/4] overflow-hidden mb-3 group cursor-pointer">
        <img
          src={product.image}
          alt={product.name}
          className="relative z-10 object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 flex items-center justify-center text-gray-300 font-bold opacity-20 text-4xl italic uppercase">
          Arlo
        </div>
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-black text-white text-[8px] px-2 py-1 uppercase tracking-widest font-bold z-20">
            New
          </span>
        )}
        {product.isSale && (
          <span className="absolute top-3 left-3 bg-orange-600 text-white text-[8px] px-2 py-1 uppercase tracking-widest font-bold z-20">
            Sale
          </span>
        )}
      </Link>
      <div className="flex flex-col flex-1 space-y-1">
        <div className="flex justify-between items-start">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-[11px] uppercase font-bold tracking-wider leading-tight group-hover:opacity-70 transition-opacity">
              {product.name}
            </h3>
          </Link>
          <span className="text-[11px] font-medium text-gray-500 whitespace-nowrap ml-2">Rs. {product.price.toLocaleString()}</span>
        </div>
        <p className="text-[9px] text-gray-400 uppercase tracking-tighter">{product.category}</p>
      </div>
    </motion.div>
  );
};
