import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import ProductCard from '../../components/client/ProductCard';

const Home: React.FC = () => {
  const { watches } = useShop();
  
  const featuredWatches = watches.slice(0, 4);
  const trendingWatches = watches.slice(4, 8);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Watch Background" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="block text-white/80 uppercase tracking-[0.3em] text-sm font-medium mb-6"
          >
            The Art of Horology
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 leading-tight"
          >
            Timeless Elegance <br/> Redefined
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link 
              to="/shop" 
              className="bg-white text-black px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors w-full sm:w-auto"
            >
              Explore Collection
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">Featured Timepieces</h2>
            <p className="text-zinc-500 text-sm uppercase tracking-wider">Curated selection of our finest watches</p>
          </div>
          <Link to="/shop" className="hidden md:flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-zinc-600 transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredWatches.map(watch => (
            <ProductCard key={watch._id || watch.id} watch={watch} />
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider border-b border-black pb-1 hover:text-zinc-600 transition-colors">
            View All Collection <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-zinc-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Shop by Category</h2>
            <div className="w-16 h-1 bg-black mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Luxury', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=600' },
              { name: 'Sport', image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=80&w=600' },
              { name: 'Smartwatch', image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&q=80&w=600' },
              { name: 'Classic', image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=600' },
              { name: 'Professional', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=600' }
            ].map((category, idx) => (
              <Link key={idx} to={`/shop?category=${category.name}`} className="group relative h-96 overflow-hidden block">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">{category.name}</h3>
                  <span className="inline-block border-b border-white text-white text-xs font-bold uppercase tracking-widest pb-1 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Explore
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Discount Banner */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1587836374828-cb4387df3eb7?auto=format&fit=crop&q=80&w=2000" 
            alt="Discount Banner" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-zinc-900/80" />
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <span className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4 block">Limited Time Offer</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">End of Season Sale</h2>
          <p className="text-zinc-300 mb-8 text-lg">Enjoy up to 30% off on selected luxury timepieces. Elevate your style with our exclusive collection.</p>
          <Link 
            to="/shop" 
            className="inline-block bg-amber-500 text-black px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-amber-400 transition-colors"
          >
            Shop the Sale
          </Link>
        </div>
      </section>

      {/* Trending Slider (Simplified as grid for now) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Trending Now</h2>
          <p className="text-zinc-500 text-sm uppercase tracking-wider">Most sought-after pieces this week</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trendingWatches.map(watch => (
            <ProductCard key={watch._id || watch.id} watch={watch} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
