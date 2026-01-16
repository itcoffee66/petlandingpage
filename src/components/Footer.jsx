import React from 'react';
import { Facebook, Twitter, Instagram, ArrowUp } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const { pathname } = useLocation();

  const getLink = (href) => {
    if (href.startsWith('#')) {
      return pathname === '/' ? href : `/${href}`;
    }
    return href;
  };

  return (
    <footer className="bg-brand-dark text-white pt-32 pb-12 relative overflow-hidden">
      {/* Wave Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg className="relative block w-[calc(100%+1.3px)] h-[80px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff"></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <span className="text-4xl font-display font-bold text-white block">PetLife</span>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              致力于为全球宠物提供最天然、最健康的食品。让爱宠陪伴更长久，生活更快乐。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-orange hover:scale-110 transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-orange hover:scale-110 transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-orange hover:scale-110 transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6 text-brand-yellow">快速链接</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to={getLink('#home')} className="hover:text-brand-orange transition-colors">首页</Link></li>
              <li><Link to="/products" className="hover:text-brand-orange transition-colors">所有产品</Link></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">关于我们</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">联系客服</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-brand-yellow">联系我们</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-white/50">电话：</span>
                <span className="font-medium text-white">400-123-4567</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-white/50">邮箱：</span>
                <span className="font-medium text-white">hello@petlife.com</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-white/50">地址：</span>
                <span className="font-medium text-white">上海市静安区<br/>南京西路1266号</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-brand-yellow">订阅动态</h4>
            <p className="text-gray-400 text-sm mb-4">订阅我们的通讯，获取最新优惠和养宠知识。</p>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="您的邮箱地址" 
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
              />
              <button className="w-full px-4 py-3 bg-brand-orange text-white rounded-xl font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-brand-orange/20">
                订阅
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} PetLife. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">隐私政策</a>
            <a href="#" className="hover:text-white transition-colors">服务条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
