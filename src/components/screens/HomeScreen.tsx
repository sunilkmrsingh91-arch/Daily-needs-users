import React from 'react';
import { Category, Product } from '../../types';
import { ProductCard } from '../ProductCard';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Flame, Award, Tag } from 'lucide-react';

interface HomeScreenProps {
  categories: Category[];
  products: Product[];
  cartItemsMap: { [productId: string]: number };
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onSelectProduct: (product: Product) => void;
  onSelectCategory: (categoryId: string) => void;
  onGoToSearch: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  categories,
  products,
  cartItemsMap,
  onAddToCart,
  onUpdateQuantity,
  onSelectProduct,
  onSelectCategory,
  onGoToSearch,
}) => {
  const bestSellers = products.filter((p) => p.isBestSeller);
  const popularProducts = products.filter((p) => p.isPopular);
  const recommendedProducts = products.filter((p) => p.isRecommended || p.discount);

  return (
    <div className="space-y-6 pb-20 animate-fade-in">
      {/* Promotional Banner Carousel / Hero Banner */}
      <div className="px-4 pt-2">
        <div className="relative bg-gradient-to-r from-green-700 via-green-600 to-emerald-700 rounded-3xl p-5 text-white shadow-lg overflow-hidden flex items-center justify-between">
          <div className="absolute -right-6 -bottom-6 w-36 h-36 bg-white/10 rounded-full blur-xl pointer-events-none" />
          <div className="space-y-2 z-10 max-w-[210px]">
            <span className="bg-emerald-500/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Special Offer
            </span>
            <h2 className="text-xl font-extrabold tracking-tight leading-tight">
              Fresh Organic Vegetables & Fruits
            </h2>
            <p className="text-xs text-green-100 font-hindi">
              हर दिन की जरूरत, अब आपके मोबाइल पर।
            </p>
            <div className="pt-1">
              <button
                onClick={onGoToSearch}
                className="bg-white text-green-800 text-xs font-bold px-3.5 py-2 rounded-xl shadow-sm hover:bg-green-50 transition flex items-center gap-1.5"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="z-10 shrink-0">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&auto=format&fit=crop&q=80"
              alt="Grocery Basket"
              className="w-28 h-28 object-cover rounded-2xl shadow-md border-2 border-white/20 transform rotate-3"
            />
          </div>
        </div>
      </div>

      {/* Trust Badges Bar */}
      <div className="px-4">
        <div className="bg-green-50/80 border border-green-200/60 rounded-2xl p-3 grid grid-cols-3 gap-2 text-center">
          <div className="flex flex-col items-center">
            <Zap className="w-5 h-5 text-green-600 mb-0.5" />
            <span className="text-[11px] font-bold text-gray-800">15 Min Delivery</span>
            <span className="text-[9px] text-gray-500">Super fast</span>
          </div>
          <div className="flex flex-col items-center border-x border-green-200/60">
            <ShieldCheck className="w-5 h-5 text-green-600 mb-0.5" />
            <span className="text-[11px] font-bold text-gray-800">100% Fresh</span>
            <span className="text-[9px] text-gray-500">Quality checked</span>
          </div>
          <div className="flex flex-col items-center">
            <Award className="w-5 h-5 text-green-600 mb-0.5" />
            <span className="text-[11px] font-bold text-gray-800">Best Prices</span>
            <span className="text-[9px] text-gray-500">Guaranteed</span>
          </div>
        </div>
      </div>

      {/* Shop by Categories */}
      <div className="space-y-3">
        <div className="px-4 flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-green-600" />
            <span>Shop by Categories</span>
          </h3>
          <span
            onClick={() => onSelectCategory('all')}
            className="text-xs font-bold text-green-600 cursor-pointer hover:underline"
          >
            See All ({categories.length})
          </span>
        </div>

        <div className="px-4 overflow-x-auto no-scrollbar pb-2">
          <div className="flex gap-3">
            {categories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="flex flex-col items-center gap-1.5 shrink-0 w-20 cursor-pointer group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 overflow-hidden shadow-xs group-hover:border-green-600 transition p-2 flex items-center justify-center">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover rounded-xl group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <span className="text-[11px] font-bold text-gray-800 text-center truncate w-full group-hover:text-green-600 transition">
                  {cat.name}
                </span>
                <span className="text-[9px] text-gray-400 font-hindi -mt-1 truncate w-full text-center">
                  {cat.hindiName}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Best Selling Products */}
      <div className="space-y-3">
        <div className="px-4 flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>Best Selling Products</span>
          </h3>
          <span className="text-xs text-gray-400 font-medium">Hot deals</span>
        </div>

        <div className="px-4 grid grid-cols-2 gap-3">
          {bestSellers.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantityInCart={cartItemsMap[product.id] || 0}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </div>

      {/* Popular Products */}
      <div className="space-y-3">
        <div className="px-4 flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-green-600" />
            <span>Popular in Daily Needs</span>
          </h3>
        </div>

        <div className="px-4 grid grid-cols-2 gap-3">
          {popularProducts.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantityInCart={cartItemsMap[product.id] || 0}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </div>

      {/* Recommended Products */}
      <div className="space-y-3">
        <div className="px-4 flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wide">
            Recommended For You
          </h3>
        </div>

        <div className="px-4 grid grid-cols-2 gap-3">
          {recommendedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantityInCart={cartItemsMap[product.id] || 0}
              onAddToCart={onAddToCart}
              onUpdateQuantity={onUpdateQuantity}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
