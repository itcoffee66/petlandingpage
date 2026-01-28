import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MotionDiv = motion.div;
const MotionH1 = motion.h1;
const MotionP = motion.p;
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, Plus, Cat, Dog, Bone, Activity, Sparkles } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';
import { products as allProducts } from '../data/products';

/* product data is in src/data/products.js */

const categories = [
  { id: 'all', name: '全部', icon: Sparkles },
  { id: 'cat', name: '猫咪主粮', icon: Cat },
  { id: 'dog', name: '狗狗主粮', icon: Dog },
  { id: 'snacks', name: '美味零食', icon: Bone },
  { id: 'supplements', name: '营养保健', icon: Activity }
];

const AllProducts = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = allProducts.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-cream-100 bg-noise pt-24 pb-20 relative overflow-hidden">
      {/* Decorative Background Blobs */}
      <div className="fixed top-20 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl -z-10 animate-blob"></div>
      <div className="fixed bottom-0 left-0 w-80 h-80 bg-brand-green/5 rounded-full blur-3xl -z-10 animate-blob animation-delay-2000"></div>

      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <MotionDiv
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block mb-2 px-4 py-1.5 rounded-full bg-brand-yellow/20 text-brand-dark text-sm font-bold tracking-wide"
          >
            NATURAL & HEALTHY
          </MotionDiv>
          <MotionH1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold text-brand-dark mb-4"
          >
            精选好物
          </MotionH1>
          <MotionP 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-500 max-w-2xl mx-auto font-medium"
          >
            为您的爱宠挑选最适合的健康食品与用品
          </MotionP>
        </div>

        {/* Filters & Search Bar */}
        <div className="sticky top-20 z-30 mb-12 bg-white/80 backdrop-blur-xl p-4 rounded-[2rem] shadow-lg border border-white/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Category Tabs */}
            <div className="flex overflow-x-auto w-full md:w-auto pb-2 md:pb-0 gap-2 no-scrollbar">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-full font-bold transition-all whitespace-nowrap relative ${
                      isActive 
                        ? 'text-white' 
                        : 'text-gray-500 hover:text-brand-orange hover:bg-orange-50'
                    }`}
                  >
                    {isActive && (
                      <MotionDiv
                        layoutId="activeCategory"
                        className="absolute inset-0 bg-brand-orange rounded-full shadow-lg shadow-brand-orange/30"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      {cat.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72 group">
              <input
                type="text"
                placeholder="搜索产品..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 pl-11 rounded-full bg-gray-50 border border-transparent focus:bg-white focus:border-brand-orange/50 focus:ring-4 focus:ring-brand-orange/10 transition-all outline-none"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-orange transition-colors w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <MotionDiv 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product) => (
              <MotionDiv
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={product.id}
                className="group bg-white rounded-[2.5rem] p-4 shadow-xl shadow-gray-100/50 hover:shadow-2xl hover:shadow-brand-orange/10 transition-all duration-500 border border-transparent hover:border-brand-orange/10"
              >
                {/* Image Area */}
                <Link
                  to={`/products/${product.id}`}
                  className={`block relative h-64 rounded-[2rem] overflow-hidden ${product.bg} mb-5`}
                  aria-label={`查看商品：${product.name}`}
                >
                  <ImageWithFallback 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Tags */}
                  <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                    {product.tags.map((tag, i) => (
                      <span key={i} className="bg-white/90 backdrop-blur-md text-brand-dark text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm border border-white/50">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Quick Add Button */}
                  <button
                    type="button"
                    onClick={(e) => e.preventDefault()}
                    className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-brand-dark translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-brand-orange hover:text-white z-10"
                  >
                    <Plus className="w-6 h-6" />
                  </button>

                  {/* Overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </Link>
                
                {/* Content Area */}
                <div className="px-2 pb-2">
                  <div className="flex justify-between items-start mb-2">
                    <Link to={`/products/${product.id}`} className="flex-1 pr-2">
                      <h3 className="text-lg font-bold text-brand-dark line-clamp-1 group-hover:text-brand-orange transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                  </div>
                  
                  <p className="text-xs text-gray-500 mb-4 line-clamp-2 min-h-[2.5em]">
                    {product.description}
                  </p>

                  <div className="flex justify-between items-center p-1 bg-gray-50 rounded-2xl group-hover:bg-white transition-colors border border-transparent group-hover:border-gray-100">
                    <span className="text-2xl font-display font-bold text-brand-orange px-3">
                      {product.price}
                    </span>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-brand-dark text-white rounded-xl hover:bg-brand-orange transition-all font-bold text-sm shadow-md hover:shadow-lg active:scale-95">
                      <ShoppingCart className="w-4 h-4" />
                      购买
                    </button>
                  </div>
                </div>
              </MotionDiv>
            ))}
          </AnimatePresence>
        </MotionDiv>

        {filteredProducts.length === 0 && (
          <MotionDiv 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6 text-gray-400">
              <Search className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-brand-dark mb-2">没有找到相关产品</h3>
            <p className="text-gray-500">换个关键词试试看？</p>
          </MotionDiv>
        )}
      </div>
    </div>
  );
};

export default AllProducts;
