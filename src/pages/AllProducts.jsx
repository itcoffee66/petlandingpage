import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Filter, Search, ChevronDown, Plus } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

const allProducts = [
  {
    id: 1,
    name: "全价无谷鸡肉猫粮",
    price: "¥128",
    image: "https://images.unsplash.com/photo-1589924691195-41432c84c161?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "cat",
    tags: ["热销", "全年龄"],
    bg: "bg-orange-50"
  },
  {
    id: 2,
    name: "深海鱼油亮毛配方",
    price: "¥156",
    image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "supplements",
    tags: ["美毛", "护肤"],
    bg: "bg-blue-50"
  },
  {
    id: 3,
    name: "冻干生骨肉双拼",
    price: "¥188",
    image: "https://images.unsplash.com/photo-1623366302587-b38b1ddaefd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "dog",
    tags: ["高蛋白", "适口性佳"],
    bg: "bg-green-50"
  },
  {
    id: 4,
    name: "天然有机洁牙骨",
    price: "¥45",
    image: "https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "snacks",
    tags: ["洁牙", "耐咬"],
    bg: "bg-yellow-50"
  },
  {
    id: 5,
    name: "幼猫离乳期奶糕",
    price: "¥89",
    image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "cat",
    tags: ["易消化", "高营养"],
    bg: "bg-pink-50"
  },
  {
    id: 6,
    name: "大型犬关节养护片",
    price: "¥210",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "supplements",
    tags: ["关节", "老年犬"],
    bg: "bg-purple-50"
  },
  {
    id: 7,
    name: "冻干鸡胸肉零食",
    price: "¥39",
    image: "https://images.unsplash.com/photo-1608408843596-f31b5646f5b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "snacks",
    tags: ["纯肉", "0添加"],
    bg: "bg-red-50"
  },
  {
    id: 8,
    name: "三文鱼低敏狗粮",
    price: "¥258",
    image: "https://images.unsplash.com/photo-1597843786271-105124152c74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "dog",
    tags: ["低敏", "亮毛"],
    bg: "bg-indigo-50"
  }
];

const categories = [
  { id: 'all', name: '全部' },
  { id: 'cat', name: '猫咪主粮' },
  { id: 'dog', name: '狗狗主粮' },
  { id: 'snacks', name: '美味零食' },
  { id: 'supplements', name: '营养保健' }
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
    <div className="min-h-screen bg-cream-100 bg-noise pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-brand-dark mb-6"
          >
            精选好物
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-500 max-w-2xl mx-auto"
          >
            为您的爱宠挑选最适合的健康食品与用品
          </motion.p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2.5 rounded-full font-bold transition-all ${
                  activeCategory === cat.id 
                    ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/30' 
                    : 'bg-white text-gray-500 hover:bg-white/80 hover:text-brand-orange'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="搜索产品..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-3 pl-12 rounded-full bg-white border-none focus:ring-2 focus:ring-brand-orange/20 shadow-sm"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>

        {/* Product Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {filteredProducts.map((product) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={product.id}
              className="group bg-white rounded-[2rem] p-3 shadow-lg hover:shadow-xl hover:shadow-brand-orange/5 transition-all duration-300"
            >
              <div className={`relative h-64 rounded-[1.5rem] overflow-hidden ${product.bg} mb-4`}>
                <ImageWithFallback 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 flex gap-1 flex-wrap">
                  {product.tags.map((tag, i) => (
                    <span key={i} className="bg-white/90 backdrop-blur-md text-brand-dark text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg text-brand-dark opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand-orange hover:text-white">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              
              <div className="px-3 pb-2">
                <h3 className="text-lg font-bold text-brand-dark mb-2 line-clamp-1">{product.name}</h3>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-2xl font-display font-bold text-brand-orange">{product.price}</span>
                  <button className="p-2.5 bg-brand-dark text-white rounded-full hover:bg-brand-orange transition-colors">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">没有找到相关产品</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllProducts;
