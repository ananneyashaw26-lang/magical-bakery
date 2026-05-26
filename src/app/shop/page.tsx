'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/products';
import { SlidersHorizontal, Search } from 'lucide-react';

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Category filter
    if (activeCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === activeCategory);
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return filtered;
  }, [activeCategory, sortBy, searchQuery]);

  return (
    <div className="min-h-screen bg-[#FFFDF9] pt-28 pb-20 px-4 md:px-8 relative overflow-hidden">
      {/* Decorative Pastel Background Blobs */}
      <div className="absolute top-40 left-10 w-80 h-80 rounded-full bg-[#FF8DA1]/10 filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-45 right-10 w-96 h-96 rounded-full bg-[#D6C7FF]/15 filter blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-[#B2F7EF]/10 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#FF8DA1] mb-3 block">
            ✨ Explore Our Collection
          </span>
          <h1 className="text-4xl md:text-6xl font-black font-[var(--font-playfair)] text-[#4E3629]">
            The <span className="text-[#FF8DA1]">Sweet Shop</span>
          </h1>
          <div className="w-24 h-1.5 bg-[#FF8DA1] rounded-full mx-auto mt-4 mb-4" />
          <p className="mt-4 text-[#4E3629]/60 font-bold max-w-md mx-auto text-sm">
            Discover our complete collection of magical desserts baked with fairy dust and childhood dreams.
          </p>
        </motion.div>

        {/* Filters Bar */}
        <motion.div
          className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {/* Search */}
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4E3629]/40" size={16} />
            <input
              type="text"
              placeholder="Search desserts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border-4 border-chocolate/5 text-chocolate placeholder:text-chocolate/30 text-sm focus:outline-none focus:border-[#FF8DA1]/30 font-bold shadow-sm"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={14} className="text-[#4E3629]/50" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-2xl bg-white border-4 border-chocolate/5 text-chocolate/80 text-sm focus:outline-none focus:border-[#FF8DA1]/30 appearance-none cursor-pointer font-bold shadow-sm pr-8"
              style={{
                backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%234E3629' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 12px center',
                backgroundSize: '16px'
              }}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </motion.div>

        {/* Categories */}
        <motion.div
          className="flex flex-wrap gap-3 mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-2xl text-sm font-black transition-all flex items-center gap-2 border-2 border-transparent shadow-sm ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-[#FF8DA1] to-[#D6C7FF] text-[#4E3629] shadow-md shadow-[#FF8DA1]/20'
                  : 'bg-white border-[#4E3629]/5 text-chocolate hover:text-[#FF8DA1] hover:border-[#FF8DA1]/20'
              }`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="filter drop-shadow-sm">{cat.emoji}</span>
              <span>{cat.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Results Count */}
        <p className="text-xs font-bold text-[#4E3629]/40 mb-6">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'dessert' : 'desserts'}
        </p>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <motion.div
            className="text-center py-20 bg-white/40 border-4 border-dashed border-[#4E3629]/10 rounded-[32px] max-w-lg mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className="text-6xl mb-4 block">🔍</span>
            <p className="text-[#4E3629]/60 text-lg font-bold">No desserts found</p>
            <p className="text-[#4E3629]/40 text-sm mt-2">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
