import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';

export const Cart = () => {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-heading font-bold uppercase tracking-tight mb-4">Your Bag is Empty</h1>
        <p className="text-gray-500 mb-8 text-center max-w-md">Looks like you haven't added any items to your bag yet. Start exploring our latest drops.</p>
        <Link to="/shop">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full px-4 sm:px-10 py-10 space-y-10">
      <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-12">Shopping Bag</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="w-full lg:w-2/3">
          <div className="hidden md:grid grid-cols-6 gap-4 border-b border-gray-100 pb-4 mb-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <div className="col-span-3">Product</div>
            <div className="col-span-1 text-center">Quantity</div>
            <div className="col-span-1 text-right">Price</div>
            <div className="col-span-1 text-right">Total</div>
          </div>
          
          <ul className="space-y-8 md:space-y-0 text-sm">
            {items.map((item) => (
              <li key={item.id} className="flex flex-col md:grid md:grid-cols-6 gap-4 items-start md:items-center py-4 border-b border-gray-50">
                <div className="col-span-3 flex space-x-4 w-full">
                  <div className="bg-gray-100 w-24 aspect-[3/4] flex-shrink-0 relative overflow-hidden group">
                     <div className="absolute inset-0 flex items-center justify-center text-gray-300 font-bold opacity-20 text-3xl italic uppercase pointer-events-none z-0">
                      Arlo
                    </div>
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover relative z-10 mix-blend-multiply" />
                  </div>
                  <div className="flex flex-col flex-1 pb-2">
                    <Link to={`/product/${item.productId}`} className="font-bold text-[11px] hover:text-gray-500 transition-colors uppercase tracking-wider">
                      {item.name}
                    </Link>
                    <p className="text-gray-500 text-[10px] tracking-widest uppercase font-bold mt-1">Size: {item.size}</p>
                    
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="mt-auto text-gray-400 hover:text-black flex items-center transition-colors text-[9px] uppercase font-bold tracking-widest"
                    >
                      <Trash2 size={12} className="mr-1" /> Remove
                    </button>
                  </div>
                </div>

                <div className="col-span-1 flex items-center justify-between md:justify-center w-full md:w-auto border md:border-none p-2 md:p-0">
                  <span className="md:hidden text-gray-400 uppercase tracking-widest font-bold text-[9px]">Qty</span>
                  <div className="flex items-center space-x-3 bg-gray-50 md:bg-transparent px-2 md:px-0 rounded-none md:rounded-none">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-black transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-4 text-center font-bold text-[10px]">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-black transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>

                <div className="col-span-1 flex items-center justify-between md:justify-end w-full md:w-auto text-[11px] font-medium text-gray-500">
                   <span className="md:hidden text-gray-400 uppercase tracking-widest font-bold text-[9px]">Price</span>
                  <span>Rs. {item.price.toLocaleString()}</span>
                </div>
                
                <div className="col-span-1 flex items-center justify-between md:justify-end w-full md:w-auto text-[11px] font-bold">
                  <span className="md:hidden text-gray-400 uppercase tracking-widest font-bold text-[9px]">Total</span>
                  <span>Rs. {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-1/3">
          <div className="bg-gray-50 p-6 md:p-8 rounded-none border border-gray-100">
            <h2 className="font-bold text-[12px] uppercase tracking-widest mb-6 pb-4 border-b border-gray-200">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-[10px] font-bold tracking-widest uppercase">
              <div className="flex justify-between">
                <span className="text-gray-400">Subtotal</span>
                <span>Rs. {totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Shipping</span>
                <span>At checkout</span>
              </div>
            </div>
            
            <div className="flex justify-between items-end border-t border-gray-200 pt-6 mb-8 text-[10px] font-bold tracking-widest uppercase">
              <span>Estimated Total</span>
              <span className="text-[12px] font-bold">Rs. {totalPrice.toLocaleString()}</span>
            </div>
            
            <Button size="full" onClick={() => navigate('/checkout')} className="flex justify-between items-center px-6">
              <span>Checkout</span>
              <ArrowRight size={14} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
