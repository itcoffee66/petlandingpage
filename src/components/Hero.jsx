import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-to-br from-primary-50 to-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              天然甄选，<br />
              只为爱宠<span className="text-primary-600">更健康</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              我们坚持使用人类食用级别的天然食材，0添加剂，0诱食剂。科学营养配比，让毛孩子每一口都吃得放心，活得开心。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center px-8 py-3 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors text-lg font-medium">
                立即选购
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button className="flex items-center justify-center px-8 py-3 border-2 border-primary-600 text-primary-600 rounded-full hover:bg-primary-50 transition-colors text-lg font-medium">
                了解更多
              </button>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-gray-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="user" />
                  </div>
                ))}
              </div>
              <p>已有 10,000+ 铲屎官信赖选择</p>
            </div>
          </div>
          <div className="md:w-1/2 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Happy Dog" 
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-200 rounded-full opacity-50 blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-200 rounded-full opacity-50 blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
