import React from 'react';
import { Button } from '../components/ui/Button';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="w-full px-4 sm:px-10 py-10 space-y-10">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">Contact</h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-sm">Have a question about sizing, materials, or just want to connect? Reach out to us.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
        {/* Info */}
        <div className="w-full md:w-1/3">
          <div className="bg-gray-50 p-8 border border-gray-100">
            <h2 className="font-bold text-[12px] uppercase tracking-widest mb-8 text-black border-b border-gray-200 pb-2">Visit Our Studio</h2>
            
            <ul className="space-y-6 text-sm text-gray-600">
              <li className="flex items-start space-x-4">
                <MapPin size={18} className="text-black flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[10px] text-black uppercase tracking-widest mb-1">Address</p>
                  <p className="text-[12px]">Boudha Stupa Marg<br/>Kathmandu 44600<br/>Nepal</p>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <Phone size={18} className="text-black flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[10px] text-black uppercase tracking-widest mb-1">Phone / WhatsApp</p>
                  <p className="text-[12px]">+977 980-0000000</p>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <Mail size={18} className="text-black flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[10px] text-black uppercase tracking-widest mb-1">Email</p>
                  <p className="text-[12px]">hello@arloboudha.com</p>
                </div>
              </li>
            </ul>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="font-bold text-black uppercase tracking-widest mb-4 text-[10px]">Follow Us</h3>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center space-x-2 text-gray-600 hover:text-black transition-colors">
                <Instagram size={18} />
                <span className="text-[12px] uppercase tracking-widest font-bold">@arloboudha</span>
              </a>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="w-full md:w-2/3">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Thanks for reaching out! We'll get back to you soon.")}}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[9px] font-bold uppercase tracking-widest text-black mb-2">Name</label>
                <input required type="text" className="w-full border border-gray-200 p-3 text-[10px] uppercase font-bold focus:outline-none focus:border-black transition-colors rounded-none bg-gray-50/50" />
              </div>
              <div>
                <label className="block text-[9px] font-bold uppercase tracking-widest text-black mb-2">Email</label>
                <input required type="email" className="w-full border border-gray-200 p-3 text-[10px] uppercase font-bold focus:outline-none focus:border-black transition-colors rounded-none bg-gray-50/50" />
              </div>
            </div>
            
             <div>
                <label className="block text-[9px] font-bold uppercase tracking-widest text-black mb-2">Subject</label>
                <select className="w-full border border-gray-200 p-3 text-[10px] uppercase font-bold focus:outline-none focus:border-black transition-colors rounded-none appearance-none bg-gray-50/50">
                  <option>Order Inquiry</option>
                  <option>Sizing Question</option>
                  <option>Returns / Exchanges</option>
                  <option>Wholesale</option>
                  <option>Other</option>
                </select>
            </div>

            <div>
              <label className="block text-[9px] font-bold uppercase tracking-widest text-black mb-2">Message</label>
              <textarea required rows={6} className="w-full border border-gray-200 p-3 text-[10px] uppercase font-bold focus:outline-none focus:border-black transition-colors rounded-none bg-gray-50/50"></textarea>
            </div>

            <Button type="submit">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
