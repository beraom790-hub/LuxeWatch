import React from 'react';
import { motion } from 'motion/react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Our Story</h1>
          <p className="text-zinc-500 text-sm uppercase tracking-wider">A legacy of precision</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1548171915-e7afaca00c8c?auto=format&fit=crop&q=80&w=1200" 
              alt="Watchmaker at work" 
              className="w-full h-[600px] object-cover rounded-sm shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-serif font-bold text-gray-900">Crafting Time Since 1924</h2>
            <p className="text-zinc-600 leading-relaxed text-lg">
              LuxeWatch began with a simple yet profound vision: to curate and create timepieces that transcend mere utility. For nearly a century, we have been the custodians of horological excellence, bridging the gap between master watchmakers and those who appreciate the fine art of timekeeping.
            </p>
            <p className="text-zinc-600 leading-relaxed text-lg">
              Our journey started in a small atelier in Geneva, where our founders meticulously assembled mechanical marvels. Today, while our reach is global, our commitment to that original artisanal spirit remains unwavering. We don't just sell watches; we offer heirlooms.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-zinc-100">
              <div>
                <h3 className="text-4xl font-serif font-bold text-black mb-2">100+</h3>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">Years of Heritage</p>
              </div>
              <div>
                <h3 className="text-4xl font-serif font-bold text-black mb-2">50k</h3>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">Curated Pieces</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="bg-zinc-50 py-24 px-8 text-center">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-12">Our Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <div>
              <div className="w-16 h-16 mx-auto border border-black flex items-center justify-center mb-6 rounded-full">
                <span className="font-serif italic text-2xl">01</span>
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-4">Authenticity</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">Every timepiece in our collection is rigorously authenticated by our master horologists, ensuring provenance and mechanical integrity.</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto border border-black flex items-center justify-center mb-6 rounded-full">
                <span className="font-serif italic text-2xl">02</span>
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-4">Craftsmanship</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">We celebrate the intricate dance of gears and springs. We champion brands that prioritize hand-finishing and mechanical innovation.</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto border border-black flex items-center justify-center mb-6 rounded-full">
                <span className="font-serif italic text-2xl">03</span>
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wider mb-4">Legacy</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">A great watch outlives its owner. We guide our clients in selecting pieces that will be cherished across generations.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
