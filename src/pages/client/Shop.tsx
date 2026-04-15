import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Filter, ChevronDown, Search } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import ProductCard from '../../components/client/ProductCard';

const Shop: React.FC = () => {
  const { watches } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const categoryQuery = searchParams.get('category') || '';
  const qParam = searchParams.get('q') || '';
  const [search, setSearch] = useState(qParam);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [sortOrder, setSortOrder] = useState('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const brands = useMemo(() => Array.from(new Set(watches.map(w => w.brand))), [watches]);
  const categories = useMemo(() => Array.from(new Set(watches.map(w => w.category))), [watches]);

  const filteredWatches = useMemo(() => {
    let result = watches;

    if (categoryQuery) {
      result = result.filter(w => w.category.toLowerCase() === categoryQuery.toLowerCase());
    }

    if (selectedBrand) {
      result = result.filter(w => w.brand === selectedBrand);
    }

    if (search) {
      result = result.filter(w => w.name.toLowerCase().includes(search.toLowerCase()) || w.brand.toLowerCase().includes(search.toLowerCase()));
    }

    if (sortOrder === 'price-low') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-high') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [watches, categoryQuery, selectedBrand, search, sortOrder]);

  useEffect(() => {
    // Keep local state in sync when URL changes (back/forward, navbar search, etc.)
    setSearch(qParam);
  }, [qParam]);

  const updateQueryParam = (key: string, value: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set(key, value);
      else next.delete(key);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            {categoryQuery ? `${categoryQuery} Collection` : 'All Timepieces'}
          </h1>
          <p className="text-zinc-500 text-sm uppercase tracking-wider">
            {filteredWatches.length} {filteredWatches.length === 1 ? 'Product' : 'Products'}
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center border-y border-gray-200 py-4 mb-12 gap-4">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider hover:text-zinc-600 transition-colors"
            >
              <Filter className="w-4 h-4" />
              Filter
            </button>
            
            <div className="relative flex-1 md:w-64">
              <input 
                type="text" 
                placeholder="Search watches..." 
                value={search}
                onChange={(e) => {
                  const next = e.target.value;
                  setSearch(next);
                  updateQueryParam('q', next.trim());
                }}
                className="w-full bg-zinc-50 border-none px-4 py-2 pl-10 text-sm focus:ring-1 focus:ring-black"
              />
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" aria-hidden />
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <span className="text-xs uppercase tracking-wider text-zinc-500 font-medium">Sort By:</span>
            <select 
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="bg-transparent border-none text-sm font-medium focus:ring-0 cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar Filters */}
          <motion.div 
            initial={false}
            animate={{ 
              height: isFilterOpen ? 'auto' : 0,
              opacity: isFilterOpen ? 1 : 0,
              display: isFilterOpen ? 'block' : 'none'
            }}
            className="md:w-64 md:!h-auto md:!opacity-100 md:!block flex-shrink-0"
          >
            <div className="space-y-8 sticky top-28">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">Categories</h3>
                <ul className="space-y-3">
                  <li>
                    <button 
                      onClick={() => setSearchParams({})}
                      className={`text-sm ${!categoryQuery ? 'font-bold text-black' : 'text-zinc-500 hover:text-black'} transition-colors`}
                    >
                      All Watches
                    </button>
                  </li>
                  {categories.map(cat => (
                    <li key={cat}>
                      <button 
                        onClick={() => {
                          setSearchParams((prev) => {
                            const next = new URLSearchParams(prev);
                            next.set('category', cat);
                            return next;
                          });
                        }}
                        className={`text-sm ${categoryQuery === cat ? 'font-bold text-black' : 'text-zinc-500 hover:text-black'} transition-colors`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">Brands</h3>
                <ul className="space-y-3">
                  <li>
                    <button 
                      onClick={() => setSelectedBrand('')}
                      className={`text-sm ${!selectedBrand ? 'font-bold text-black' : 'text-zinc-500 hover:text-black'} transition-colors`}
                    >
                      All Brands
                    </button>
                  </li>
                  {brands.map(brand => (
                    <li key={brand}>
                      <button 
                        onClick={() => setSelectedBrand(brand)}
                        className={`text-sm ${selectedBrand === brand ? 'font-bold text-black' : 'text-zinc-500 hover:text-black'} transition-colors`}
                      >
                        {brand}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredWatches.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredWatches.map(watch => (
                  <ProductCard key={watch._id || watch.id} watch={watch} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24">
                <h3 className="text-xl font-serif text-gray-900 mb-2">No watches found</h3>
                <p className="text-zinc-500">Try adjusting your filters or search criteria.</p>
                <button 
                  onClick={() => {
                    setSearchParams({});
                    setSearch('');
                    setSelectedBrand('');
                  }}
                  className="mt-6 border-b border-black pb-1 text-sm font-bold uppercase tracking-wider hover:text-zinc-600 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Shop;
