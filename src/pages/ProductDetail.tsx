import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MessageSquare } from 'lucide-react';
import { getProductById } from '../data/products';
import { Button } from '../components/ui/Button';
import { useCart } from '../context/CartContext';

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = getProductById(id || '');
  const { addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState<string>(product?.image || '');
  
  const sizes = ['S', 'M', 'L', 'XL'];

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <Button onClick={() => navigate('/shop')}>Back to Shop</Button>
      </div>
    );
  }

  const images = product.images || [product.image];

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      quantity: 1,
      image: product.image,
    });
    navigate('/cart');
  };

  const handleWhatsAppOrder = () => {
     if (!selectedSize) {
      alert('Please select a size before ordering via WhatsApp');
      return;
    }
    const message = `Hi Arlo Boudha, I'd like to order the ${product.name} in size ${selectedSize}. Price: NPR ${product.price}`;
    window.open(`https://wa.me/9779800000000?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="w-full px-4 sm:px-10 py-10">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black mb-8 transition-colors"
      >
        <ArrowLeft size={14} className="mr-2" /> Back
      </button>

      <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
        {/* Product Images */}
        <div className="w-full md:w-1/2">
          <div className="bg-gray-100 aspect-[3/4] mb-4 overflow-hidden relative">
            <div className="absolute inset-0 flex items-center justify-center text-gray-300 font-bold opacity-20 text-6xl italic uppercase pointer-events-none z-0">
              Arlo
            </div>
            <motion.img 
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              src={activeImage} 
              alt={product.name} 
              className="w-full h-full object-cover relative z-10 mix-blend-multiply"
            />
          </div>
          {images.length > 1 && (
            <div className="flex space-x-4">
              {images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 lg:w-24 aspect-[3/4] overflow-hidden border-2 transition-colors relative bg-gray-50 ${activeImage === img ? 'border-black' : 'border-transparent'}`}
                >
                  <img src={img} alt={`${product.name} ${idx}`} className="w-full h-full object-cover mix-blend-multiply" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="w-full md:w-1/2 flex flex-col pt-4 md:pt-12">
          {product.isNew && <span className="inline-block bg-black text-white text-[8px] px-2 py-1 uppercase tracking-widest font-bold self-start mb-4">New</span>}
          <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-tight mb-4">
            {product.name}
          </h1>
          <p className="text-sm font-medium text-gray-500 mb-8">Rs. {product.price.toLocaleString()}</p>
          
          <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-black">Size</span>
              <button className="text-[9px] text-gray-400 border-b border-gray-400 pb-0.5 hover:text-black uppercase tracking-widest transition-colors font-bold">Size Guide</button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 text-[10px] uppercase font-bold tracking-widest border transition-colors ${
                    selectedSize === size
                      ? 'border-black bg-black text-white'
                      : 'border-gray-200 hover:border-black text-black bg-gray-50/50'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4 mb-12">
            <Button className="flex-1" onClick={handleAddToCart}>
              Add To Cart
            </Button>
            <Button variant="outline" className="flex-1 border-black text-black hover:bg-black hover:text-white" onClick={handleWhatsAppOrder}>
              <MessageSquare size={16} className="mr-2" />
              WhatsApp
            </Button>
          </div>

          <div className="prose prose-sm text-gray-600 border-t border-gray-100 pt-8">
            <h3 className="font-bold text-[10px] tracking-widest uppercase text-black mb-4">Description</h3>
            <p className="leading-relaxed whitespace-pre-line text-sm">{product.description}</p>
            
            <h3 className="font-bold text-[10px] tracking-widest uppercase text-black mt-8 mb-4">Shipping & Returns</h3>
            <ul className="space-y-2 list-disc pl-4 text-sm">
              <li>Free delivery inside Kathmandu valley.</li>
              <li>Delivery outside Kathmandu valley via courier.</li>
              <li>Returns accepted within 7 days with original tags.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
