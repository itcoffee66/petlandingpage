import React from 'react';
import { Star } from 'lucide-react';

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
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">铲屎官们的真实反馈</h2>
          <p className="text-gray-600">听听他们怎么说</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div key={item.id} className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">"{item.content}"</p>
              <div className="flex items-center gap-4">
                <img src={item.avatar} alt={item.author} className="w-12 h-12 rounded-full" />
                <div>
                  <h4 className="font-bold text-gray-900">{item.author}</h4>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
