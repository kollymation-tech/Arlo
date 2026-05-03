import React from 'react';
import { motion } from 'motion/react';

export const About = () => {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative h-[50vh] bg-gray-50 flex items-center justify-center overflow-hidden mx-4 sm:mx-10 mt-10">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1552346154-21d32810baa3?q=80&w=2000&auto=format&fit=crop"
            alt="Kathmandu Streets"
            className="w-full h-full object-cover opacity-20 mix-blend-multiply grayscale"
          />
        </div>
         <div className="absolute inset-0 bg-gradient-to-t from-gray-50 to-transparent"></div>
        <div className="relative z-10 text-center px-4 max-w-2xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold uppercase tracking-tighter text-black"
          >
            Arlo Boudha
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-[10px] tracking-widest uppercase text-gray-500 font-bold"
          >
            Est. 2024 • Kathmandu
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-3xl mx-auto px-4 py-20">
        <div className="space-y-12 text-sm text-gray-600 leading-relaxed font-sans">
          <div>
             <h2 className="text-[10px] font-bold uppercase tracking-widest text-black mb-6 border-b border-gray-100 pb-2">The Philosophy</h2>
            <p className="text-xl font-medium text-black mb-6 leading-tight tracking-tight">
              Arlo Boudha was born from the streets of Kathmandu, merging global minimalist aesthetics with local urban culture.
            </p>
            <div className="space-y-6">
              <p>
                We believe that streetwear doesn't have to be loud to make a statement. Our focus is on the essentials: perfect fits, premium fabrics, and subtle details. Every piece in our collection is designed to be lived in, offering unparalleled comfort without sacrificing style.
              </p>
              <p>
                The name "Arlo Boudha" pays homage to our roots. Boudha is not just a location; it's a feeling, a community, and the chaotic yet serene heart of Kathmandu's youth culture. We design for the creators, the innovators, and the youth who are redefining what it means to be from Nepal.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 py-8">
             <img src="https://images.unsplash.com/photo-1492447105260-2e947425b5cc?q=80&w=800&auto=format&fit=crop" alt="Studio" className="w-full aspect-square object-cover grayscale mix-blend-multiply" />
             <img src="https://images.unsplash.com/photo-1542051812-df2de1a7008a?q=80&w=800&auto=format&fit=crop" alt="Details" className="w-full aspect-[4/5] object-cover grayscale mix-blend-multiply" />
          </div>

          <div>
             <h2 className="text-[10px] font-bold uppercase tracking-widest text-black mb-6 border-b border-gray-100 pb-2">Quality & Craft</h2>
            <div className="space-y-6">
              <p>
                We don't compromise on quality. Period. We source the finest heavyweight cotton and blend it with modern technical fabrics to create garments that drape perfectly and stand the test of time. 
              </p>
              <p>
                Our production cycles are slow and intentional, prioritizing craftsmanship over mass production. When you buy an Arlo piece, you're investing in a garment crafted with genuine care.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
