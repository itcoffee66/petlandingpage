import React, { useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full bg-white/90 backdrop-blur-md z-50 shadow-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-primary-600">PetLife</span>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-600 hover:text-primary-600 transition-colors">首页</a>
            <a href="#features" className="text-gray-600 hover:text-primary-600 transition-colors">特点</a>
            <a href="#products" className="text-gray-600 hover:text-primary-600 transition-colors">热门产品</a>
            <a href="#testimonials" className="text-gray-600 hover:text-primary-600 transition-colors">客户评价</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <ShoppingBag className="w-6 h-6 text-gray-600" />
            </button>
            <button className="bg-primary-600 text-white px-6 py-2 rounded-full hover:bg-primary-700 transition-colors">
              立即购买
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <a href="#home" className="block px-3 py-2 text-gray-600 hover:text-primary-600" onClick={() => setIsOpen(false)}>首页</a>
            <a href="#features" className="block px-3 py-2 text-gray-600 hover:text-primary-600" onClick={() => setIsOpen(false)}>特点</a>
            <a href="#products" className="block px-3 py-2 text-gray-600 hover:text-primary-600" onClick={() => setIsOpen(false)}>热门产品</a>
            <a href="#testimonials" className="block px-3 py-2 text-gray-600 hover:text-primary-600" onClick={() => setIsOpen(false)}>客户评价</a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
