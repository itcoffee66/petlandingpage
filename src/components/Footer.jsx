import React from 'react';
import { Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <span className="text-2xl font-bold text-white mb-4 block">PetLife</span>
            <p className="text-gray-400 text-sm">
              致力于为全球宠物提供最天然、最健康的食品。让爱宠陪伴更长久。
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">快速链接</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#home" className="hover:text-primary-500">首页</a></li>
              <li><a href="#products" className="hover:text-primary-500">所有产品</a></li>
              <li><a href="#" className="hover:text-primary-500">关于我们</a></li>
              <li><a href="#" className="hover:text-primary-500">联系客服</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">联系我们</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>电话：400-123-4567</li>
              <li>邮箱：hello@petlife.com</li>
              <li>地址：上海市静安区南京西路1266号</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">关注我们</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} PetLife. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
