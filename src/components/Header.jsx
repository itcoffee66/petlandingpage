import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: '首页', href: '#home' },
    { name: '特点', href: '#features' },
    { name: '热门产品', href: '#products' },
    { name: '客户评价', href: '#testimonials' }
  ];

  const getLink = (href) => {
    if (pathname === '/') {
      return href;
    }
    return `/${href}`;
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'
    }`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="text-3xl font-bold font-display text-brand-orange tracking-tight">PetLife</Link>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item, index) => {
              const target = getLink(item.href);
              return (
                <Link 
                  key={index} 
                  to={target} 
                  className="text-brand-dark font-medium hover:text-brand-orange transition-colors relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-orange transition-all group-hover:w-full"></span>
                </Link>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 hover:bg-brand-orange/10 rounded-full transition-colors text-brand-dark">
              <ShoppingBag className="w-6 h-6" />
            </button>
            <button className="bg-brand-orange text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-brand-orange/30 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
              立即购买
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-brand-dark">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 absolute w-full">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navItems.map((item, index) => {
              const target = getLink(item.href);
              return (
                <Link 
                  key={index} 
                  to={target} 
                  className="block px-4 py-3 text-brand-dark font-medium hover:bg-brand-orange/5 hover:text-brand-orange rounded-xl transition-colors" 
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
