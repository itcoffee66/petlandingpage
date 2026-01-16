import React from 'react';
import { ShoppingCart, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ImageWithFallback from './ImageWithFallback';

const products = [
  {
    id: 1,
    name: "全价无谷鸡肉猫粮",
    price: "¥128",
    image: "https://image.chukouplus.com/upload/C_1127/file/20220802/5aa418446e209646c6d2a8ff1e64941a.jpg",
    tags: ["热销", "全年龄"],
    bg: "bg-orange-50"
  },
  {
    id: 2,
    name: "深海鱼油亮毛配方",
    price: "¥156",
    image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["美毛", "护肤"],
    bg: "bg-blue-50"
  },
  {
    id: 3,
    name: "冻干生骨肉双拼",
    price: "¥188",
    image: "https://images.unsplash.com/photo-1623366302587-b38b1ddaefd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["高蛋白", "适口性佳"],
    bg: "bg-green-50"
  }
];

const Products = () => {
  return (
    <section id="products" className="py-24 bg-cream-100 bg-noise">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-dark mb-4">热门产品推荐</h2>
            <p className="text-xl text-gray-500 font-medium">专为挑剔的毛孩子准备的美味盛宴</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link 
              to="/products" 
              className="hidden md:inline-flex items-center px-6 py-3 rounded-full border-2 border-brand-dark text-brand-dark font-bold hover:bg-brand-dark hover:text-white transition-colors"
            >
              查看全部产品 &rarr;
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-[2.5rem] p-4 shadow-xl shadow-gray-100/50 hover:shadow-2xl hover:shadow-brand-orange/10 transition-all duration-500"
            >
              <div className={`relative h-72 rounded-[2rem] overflow-hidden ${product.bg} mb-6`}>
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {product.tags.map((tag, i) => (
                    <span key={i} className="bg-white/90 backdrop-blur-md text-brand-dark text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-brand-dark opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand-orange hover:text-white">
                  <Plus className="w-6 h-6" />
                </button>
              </div>
              
              <div className="px-4 pb-4">
                <h3 className="text-2xl font-bold text-brand-dark mb-3">{product.name}</h3>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-3xl font-display font-bold text-brand-orange">{product.price}</span>
                  <button className="flex items-center gap-2 px-5 py-2.5 bg-brand-dark text-white rounded-full hover:bg-brand-orange transition-colors font-bold text-sm">
                    <ShoppingCart className="w-4 h-4" />
                    购买
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Link to="/products" className="inline-flex items-center px-6 py-3 rounded-full border-2 border-brand-dark text-brand-dark font-bold hover:bg-brand-dark hover:text-white transition-colors">
            查看全部产品 &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;
