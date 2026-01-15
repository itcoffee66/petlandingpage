import React from 'react';
import { ShoppingCart } from 'lucide-react';

const products = [
  {
    id: 1,
    name: "全价无谷鸡肉猫粮",
    price: "¥128",
    image: "https://images.unsplash.com/photo-1589924691195-41432c84c161?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["热销", "全年龄"]
  },
  {
    id: 2,
    name: "深海鱼油亮毛配方",
    price: "¥156",
    image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["美毛", "护肤"]
  },
  {
    id: 3,
    name: "冻干生骨肉双拼",
    price: "¥188",
    image: "https://images.unsplash.com/photo-1623366302587-b38b1ddaefd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["高蛋白", "适口性佳"]
  }
];

const Products = () => {
  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">热门产品推荐</h2>
            <p className="text-gray-600">专为挑剔的毛孩子准备的美味盛宴</p>
          </div>
          <a href="#" className="hidden md:block text-primary-600 font-medium hover:text-primary-700">查看全部产品 &rarr;</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {product.tags.map((tag, i) => (
                    <span key={i} className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-bold px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-2xl font-bold text-primary-600">{product.price}</span>
                  <button className="p-3 bg-gray-100 rounded-full hover:bg-primary-600 hover:text-white transition-colors">
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <a href="#" className="text-primary-600 font-medium hover:text-primary-700">查看全部产品 &rarr;</a>
        </div>
      </div>
    </section>
  );
};

export default Products;
