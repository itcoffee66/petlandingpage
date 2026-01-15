import React from 'react';
import { Leaf, Heart, ShieldCheck, Award } from 'lucide-react';

const features = [
  {
    icon: <Leaf className="w-8 h-8 text-primary-600" />,
    title: "100% 天然食材",
    description: "严选农场直供的新鲜肉类和有机蔬菜，拒绝任何化学添加剂。"
  },
  {
    icon: <Heart className="w-8 h-8 text-primary-600" />,
    title: "科学营养配比",
    description: "由专业宠物营养师团队研发，满足不同年龄段宠物的营养需求。"
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary-600" />,
    title: "严格质量检测",
    description: "每批次产品均经过60+项安全检测，确保食品安全无忧。"
  },
  {
    icon: <Award className="w-8 h-8 text-primary-600" />,
    title: "兽医推荐品牌",
    description: "获得全国500+家宠物医院联合推荐，品质值得信赖。"
  }
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">为什么选择 PetLife？</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            我们不仅仅是在做宠物食品，更是在传递一份对生命的尊重与爱护。
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 bg-primary-50 rounded-2xl hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
