import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

export const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    notes: ''
  });

    if (items.length === 0 && !orderComplete) {
      navigate('/shop');
      return null;
    }
  
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };
  
    const handleCheckout = (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
      
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setOrderComplete(true);
        clearCart();
      }, 1500);
    };
  
    if (orderComplete) {
      return (
        <div className="max-w-3xl mx-auto px-4 py-24 text-center min-h-[60vh] flex flex-col items-center justify-center">
          <CheckCircle2 size={48} className="text-black mb-6" />
          <h1 className="text-3xl font-bold uppercase tracking-tight mb-4">Order Confirmed</h1>
          <p className="text-sm text-gray-500 mb-8 max-w-md leading-relaxed">
            Thank you for shopping with Arlo Boudha. Your order has been placed successfully. 
            We'll contact you shortly at {formData.phone} for delivery details.
          </p>
          <div className="bg-gray-50 border border-gray-100 p-8 w-full max-w-sm mb-8 text-left space-y-4">
             <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest border-b border-gray-100 pb-2">
                <span className="text-gray-400">Order #</span> 
                <span>AB-{Math.floor(Math.random() * 100000)}</span>
             </div>
             <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest border-b border-gray-100 pb-2">
                <span className="text-gray-400">Payment</span> 
                <span>Cash on Delivery</span>
             </div>
             <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest">
                <span className="text-gray-400">Total</span> 
                <span className="text-[12px]">Rs. {totalPrice.toLocaleString()}</span>
             </div>
          </div>
          <Link to="/">
            <Button>Return to Home</Button>
          </Link>
        </div>
      );
    }

  return (
    <div className="w-full px-4 sm:px-10 py-10 space-y-10">
      <h1 className="text-4xl font-bold uppercase tracking-tight mb-8">Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
        {/* Form */}
        <div className="w-full lg:w-3/5">
          <form onSubmit={handleCheckout} className="space-y-8">
            <div>
              <h2 className="font-bold uppercase tracking-widest mb-4 border-b border-gray-100 pb-2 text-[10px] text-gray-400">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-black mb-2">First Name *</label>
                  <input required type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full border border-gray-200 p-3 text-[10px] uppercase font-bold focus:outline-none focus:border-black transition-colors rounded-none bg-gray-50/50" />
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-black mb-2">Last Name *</label>
                  <input required type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full border border-gray-200 p-3 text-[10px] uppercase font-bold focus:outline-none focus:border-black transition-colors rounded-none bg-gray-50/50" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-black mb-2">Email *</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full border border-gray-200 p-3 text-[10px] uppercase font-bold focus:outline-none focus:border-black transition-colors rounded-none bg-gray-50/50" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-black mb-2">Phone / Mobile *</label>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full border border-gray-200 p-3 text-[10px] uppercase font-bold focus:outline-none focus:border-black transition-colors rounded-none bg-gray-50/50" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-bold uppercase tracking-widest mb-4 border-b border-gray-100 pb-2 text-[10px] text-gray-400">Shipping Address</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-black mb-2">Detailed Address *</label>
                  <input required type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full border border-gray-200 p-3 text-[10px] uppercase font-bold focus:outline-none focus:border-black transition-colors rounded-none bg-gray-50/50" placeholder="Apartment, studio, or floor" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-black mb-2">City *</label>
                  <input required type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full border border-gray-200 p-3 text-[10px] uppercase font-bold focus:outline-none focus:border-black transition-colors rounded-none bg-gray-50/50" />
                </div>
                 <div className="md:col-span-2">
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-black mb-2">Order Notes (Optional)</label>
                  <textarea name="notes" value={formData.notes} onChange={handleInputChange} rows={3} className="w-full border border-gray-200 p-3 text-[10px] uppercase font-bold focus:outline-none focus:border-black transition-colors rounded-none bg-gray-50/50" />
                </div>
              </div>
            </div>

            <div className="pt-4">
               <h2 className="font-bold uppercase tracking-widest mb-4 border-b border-gray-100 pb-2 text-[10px] text-gray-400">Payment Method</h2>
               <div className="border border-black p-4 flex items-center bg-gray-50">
                  <input type="radio" checked readOnly className="mr-3 accent-black" />
                  <span className="font-bold text-[10px] uppercase tracking-widest">Cash on Delivery (COD)</span>
               </div>
            </div>

            <Button type="submit" size="full" isLoading={isSubmitting} className="mt-8">
              Place Order
            </Button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-2/5">
          <div className="bg-gray-50 p-6 md:p-8 rounded-none border border-gray-100 sticky top-28">
            <h2 className="font-bold text-[12px] uppercase tracking-widest mb-6 pb-4 border-b border-gray-200">Order Summary</h2>
            
            <ul className="space-y-4 mb-6 border-b border-gray-200 pb-6">
              {items.map(item => (
                <li key={item.id} className="flex justify-between items-start text-sm">
                   <div className="flex space-x-4">
                      <div className="w-16 bg-gray-100 aspect-[3/4] relative overflow-hidden group">
                         <div className="absolute inset-0 flex items-center justify-center text-gray-200 font-bold opacity-30 text-xl italic uppercase pointer-events-none z-0">
                          Arlo
                        </div>
                         <img src={item.image} alt={item.name} className="w-full h-full object-cover relative z-10 mix-blend-multiply" />
                      </div>
                      <div>
                         <p className="font-bold uppercase tracking-wider text-[11px] mb-1 line-clamp-1">{item.name}</p>
                         <p className="text-[9px] tracking-widest text-gray-500 uppercase font-bold">Size: {item.size}</p>
                         <p className="text-[9px] tracking-widest text-gray-500 uppercase font-bold">Qty: {item.quantity}</p>
                      </div>
                   </div>
                   <span className="font-bold text-[11px]">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-4 mb-6 text-[10px] font-bold tracking-widest uppercase">
              <div className="flex justify-between">
                <span className="text-gray-400">Subtotal</span>
                <span>Rs. {totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Shipping</span>
                <span>Calculated via Courier</span>
              </div>
            </div>
            
            <div className="flex justify-between items-end pt-4 text-[10px] font-bold tracking-widest uppercase">
              <span>Total</span>
              <span className="text-[12px] font-bold">Rs. {totalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
