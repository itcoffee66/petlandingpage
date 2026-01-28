import React from 'react';
import { ArrowRight, PawPrint } from 'lucide-react';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-32 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-brand-yellow/20 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-brand-orange/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] bg-brand-green/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          <MotionDiv 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:w-1/2 z-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm border border-white/50 rounded-full mb-6 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-brand-green"></span>
              <span className="text-sm font-medium text-brand-dark/80">100% 天然无谷配方</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-extrabold text-brand-dark mb-6 leading-[1.1]">
              天然甄选，<br />
              只为爱宠<span className="relative inline-block ml-2 text-brand-orange">
                更健康
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-yellow -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
              我们坚持使用人类食用级别的天然食材，0添加剂，0诱食剂。科学营养配比，让毛孩子每一口都吃得放心，活得开心。
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center px-8 py-4 bg-brand-orange text-white rounded-full hover:bg-orange-600 transition-all shadow-lg shadow-brand-orange/30 hover:shadow-xl hover:-translate-y-1 text-lg font-bold group">
                立即选购
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center justify-center px-8 py-4 bg-white border-2 border-brand-orange/20 text-brand-orange rounded-full hover:bg-brand-orange/5 transition-colors text-lg font-bold">
                了解更多
              </button>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="user" className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full bg-brand-green flex items-center justify-center text-white text-xs font-bold border-2 border-white shadow-sm">
                  +2k
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex gap-1 text-brand-yellow">
                  {[1,2,3,4,5].map(i => <span key={i}>★</span>)}
                </div>
                <p className="text-xs font-medium text-gray-500">已有 10,000+ 铲屎官信赖</p>
              </div>
            </div>
          </MotionDiv>

          <MotionDiv 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:w-1/2 relative"
          >
            <div className="relative z-10">
              {/* Main Image Mask */}
              <div className="relative w-full aspect-[4/5] md:aspect-square">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 left-0 w-full h-full text-brand-orange/10 drop-shadow-2xl">
                  <path fill="#FBEEC1" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-5.3C93.5,8.6,82.2,21.5,70.9,32.4C59.6,43.3,48.3,52.2,36.4,59.3C24.5,66.4,12,71.7,-1.1,73.6C-14.2,75.5,-28.9,74,-42.2,67.6C-55.5,61.2,-67.4,49.9,-75.6,36.6C-83.8,23.3,-88.3,8,-86.1,-6.3C-83.9,-20.6,-75,-33.9,-64.1,-44.6C-53.2,-55.3,-40.3,-63.4,-27.1,-71.2C-13.9,-79,-0.4,-86.5,13.8,-87.3L28,-88.1L44.7,-76.4Z" transform="translate(100 100) scale(1.1)" />
                </svg>
                <img 
                  src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Happy Dog" 
                  className="absolute top-0 left-0 w-full h-full object-cover [clip-path:url(#blob-mask)] z-10"
                  style={{ clipPath: "path('M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-5.3C93.5,8.6,82.2,21.5,70.9,32.4C59.6,43.3,48.3,52.2,36.4,59.3C24.5,66.4,12,71.7,-1.1,73.6C-14.2,75.5,-28.9,74,-42.2,67.6C-55.5,61.2,-67.4,49.9,-75.6,36.6C-83.8,23.3,-88.3,8,-86.1,-6.3C-83.9,-20.6,-75,-33.9,-64.1,-44.6C-53.2,-55.3,-40.3,-63.4,-27.1,-71.2C-13.9,-79,-0.4,-86.5,13.8,-87.3L28,-88.1L44.7,-76.4Z')" }}
                />
                
                {/* Need to inject the clip path properly or use a simpler mask approach if clip-path is tricky with scaling. 
                    Let's use a simpler rounded blob image wrapper for stability. */}
                 <div className="absolute inset-4 rounded-[3rem] rotate-3 overflow-hidden border-4 border-white shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                      alt="Happy Dog" 
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                 </div>
              </div>

              {/* Floating Elements */}
              <MotionDiv 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center rotate-12 z-20"
              >
                <PawPrint className="w-10 h-10 text-brand-orange" />
              </MotionDiv>

              <MotionDiv 
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 -left-8 bg-white/90 backdrop-blur-md px-6 py-3 rounded-xl shadow-lg border border-white z-20"
              >
                <p className="font-bold text-brand-dark">0% 谷物添加</p>
                <p className="text-xs text-gray-500">敏感肠胃也适用</p>
              </MotionDiv>
            </div>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
};

export default Hero;
