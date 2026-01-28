import React from 'react';
import { Leaf, Heart, ShieldCheck, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const features = [
  {
    icon: <Leaf className="w-8 h-8 text-brand-green" />,
    color: "bg-brand-green/10",
    title: "100% 天然食材",
    description: "严选农场直供的新鲜肉类和有机蔬菜，拒绝任何化学添加剂。"
  },
  {
    icon: <Heart className="w-8 h-8 text-brand-orange" />,
    color: "bg-brand-orange/10",
    title: "科学营养配比",
    description: "由专业宠物营养师团队研发，满足不同年龄段宠物的营养需求。"
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-blue-500" />,
    color: "bg-blue-500/10",
    title: "严格质量检测",
    description: "每批次产品均经过60+项安全检测，确保食品安全无忧。"
  },
  {
    icon: <Award className="w-8 h-8 text-brand-yellow" />,
    color: "bg-brand-yellow/20",
    title: "兽医推荐品牌",
    description: "获得全国500+家宠物医院联合推荐，品质值得信赖。"
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-cream-100 to-white"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-20">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-dark mb-6">为什么选择 PetLife？</h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">
              我们不仅仅是在做宠物食品，更是在传递一份对生命的尊重与爱护。
            </p>
          </MotionDiv>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <MotionDiv 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 bg-white border border-gray-100 rounded-[2.5rem] shadow-xl shadow-gray-100/50 hover:shadow-2xl hover:shadow-brand-orange/10 transition-all duration-300"
            >
              <div className={`w-20 h-20 ${feature.color} rounded-3xl flex items-center justify-center mb-8 rotate-3 transition-transform group-hover:rotate-6`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-brand-dark mb-4">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed text-lg">
                {feature.description}
              </p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
