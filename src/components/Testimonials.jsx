import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const testimonials = [
  {
    id: 1,
    content: "自从换了PetLife的猫粮，我家主子的毛发明显变亮了，而且也不再软便了。真心推荐给各位铲屎官！",
    author: "王小明",
    role: "资深养猫人",
    avatar: "https://i.pravatar.cc/100?img=32"
  },
  {
    id: 2,
    content: "狗狗特别挑食，换了好几种粮都不吃。朋友推荐了这款，没想到它特别爱吃，每次都光盘。会无限回购！",
    author: "李思思",
    role: "柯基家长",
    avatar: "https://i.pravatar.cc/100?img=44"
  },
  {
    id: 3,
    content: "成分表很干净，没有任何诱食剂。作为一名兽医，我很看重这一点。营养配比也很科学，值得信赖。",
    author: "张医生",
    role: "宠物医生",
    avatar: "https://i.pravatar.cc/100?img=11"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-green/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-20">
          <MotionDiv
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-dark mb-4">铲屎官们的真实反馈</h2>
            <p className="text-xl text-gray-500 font-medium">听听他们怎么说</p>
          </MotionDiv>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <MotionDiv 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-cream-50 p-10 rounded-[2.5rem] relative group hover:bg-brand-orange hover:text-white transition-colors duration-500"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-brand-orange/20 group-hover:text-white/20 transition-colors" />
              
              <div className="flex gap-1 mb-6 text-brand-yellow">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-600 mb-8 italic text-lg leading-relaxed group-hover:text-white/90 transition-colors">
                "{item.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full border-4 border-white overflow-hidden shadow-sm">
                  <img src={item.avatar} alt={item.author} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-brand-dark group-hover:text-white transition-colors">{item.author}</h4>
                  <p className="text-sm text-gray-500 font-medium group-hover:text-white/80 transition-colors">{item.role}</p>
                </div>
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
