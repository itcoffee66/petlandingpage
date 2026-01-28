import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;
import { ArrowLeft, ShoppingCart, Heart, ShieldCheck, Truck } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';
import { getProductById } from '../data/products';

const InfoPill = ({ icon: Icon, title, desc }) => {
  const IconComponent = Icon;

  return (
    <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
        <IconComponent className="h-5 w-5" />
      </div>
      <div>
        <div className="font-bold text-brand-dark">{title}</div>
        <div className="text-sm text-gray-500">{desc}</div>
      </div>
    </div>
  );
};

const SpecRow = ({ label, value }) => (
  <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
    <span className="text-sm font-bold text-gray-500">{label}</span>
    <span className="text-sm font-bold text-brand-dark">{value}</span>
  </div>
);

const ProductDetail = () => {
  const { id } = useParams();
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="min-h-screen bg-cream-100 bg-noise pt-24 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl rounded-[2.5rem] bg-white p-8 shadow-xl shadow-gray-100/60">
            <h1 className="text-2xl font-display font-bold text-brand-dark mb-2">没有找到该商品</h1>
            <p className="text-gray-500 mb-6">可能是链接错误或商品已下架。</p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-3 font-bold text-white hover:bg-brand-orange transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              返回商品列表
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-100 bg-noise pt-24 pb-20 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="fixed top-24 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl -z-10 animate-blob" />
      <div className="fixed bottom-0 left-0 w-80 h-80 bg-brand-green/5 rounded-full blur-3xl -z-10 animate-blob animation-delay-2000" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-brand-dark font-bold hover:text-brand-orange transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            返回商品列表
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Gallery */}
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2.5rem] p-4 shadow-xl shadow-gray-100/60"
          >
            <div className={`relative h-[420px] rounded-[2rem] overflow-hidden ${product.bg}`}>
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {product.tags?.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-white/90 backdrop-blur-md text-brand-dark text-xs font-bold px-4 py-1.5 rounded-full shadow-sm border border-white/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </MotionDiv>

          {/* Content */}
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-gray-100/60"
          >
            <div className="inline-flex mb-3 px-4 py-1.5 rounded-full bg-brand-yellow/20 text-brand-dark text-sm font-bold tracking-wide">
              PRODUCT DETAIL
            </div>

            <h1 className="text-3xl md:text-4xl font-display font-bold text-brand-dark mb-3">
              {product.name}
            </h1>
            <p className="text-gray-500 font-medium mb-6">{product.description}</p>

            <div className="flex items-end justify-between gap-6 mb-8">
              <div>
                <div className="text-sm font-bold text-gray-400 mb-1">价格</div>
                <div className="text-4xl font-display font-bold text-brand-orange">{product.price}</div>
              </div>
              <div className="flex gap-3">
                <button
                  className="inline-flex items-center gap-2 rounded-full border-2 border-brand-dark px-5 py-3 font-bold text-brand-dark hover:bg-brand-dark hover:text-white transition-colors"
                  type="button"
                >
                  <Heart className="w-5 h-5" />
                  收藏
                </button>
                <button
                  className="inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-3 font-bold text-white hover:bg-brand-orange transition-colors"
                  type="button"
                >
                  <ShoppingCart className="w-5 h-5" />
                  立即购买
                </button>
              </div>
            </div>

            {/* Highlights */}
            {product.highlights?.length ? (
              <div className="mb-8">
                <h2 className="text-xl font-bold text-brand-dark mb-4">亮点</h2>
                <ul className="space-y-3">
                  {product.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-brand-orange" />
                      <span className="text-gray-600 font-medium">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Specs */}
            {product.specs ? (
              <div className="mb-10">
                <h2 className="text-xl font-bold text-brand-dark mb-4">规格信息</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.specs.weight && <SpecRow label="规格" value={product.specs.weight} />}
                  {product.specs.stage && <SpecRow label="适用阶段" value={product.specs.stage} />}
                  {product.specs.flavor && <SpecRow label="口味" value={product.specs.flavor} />}
                  {product.specs.origin && <SpecRow label="产地" value={product.specs.origin} />}
                </div>
              </div>
            ) : null}

            {/* Service */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <InfoPill icon={ShieldCheck} title="正品保障" desc="官方渠道，安心可追溯" />
              <InfoPill icon={Truck} title="快速发货" desc="24小时内发出（节假日顺延）" />
              <InfoPill icon={ShieldCheck} title="售后无忧" desc="7天无理由（未拆封）" />
            </div>
          </MotionDiv>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
