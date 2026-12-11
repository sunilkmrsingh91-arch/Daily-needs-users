import React from 'react';
import { Product } from '../types';
import { Plus, Minus, Star, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  quantityInCart: number;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  quantityInCart,
  onAddToCart,
  onUpdateQuantity,
  onSelectProduct,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden group">
      {/* Image & Badges Container */}
      <div
        onClick={() => onSelectProduct(product)}
        className="relative bg-gray-50 h-36 w-full overflow-hidden cursor-pointer flex items-center justify-center p-3"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {product.discount && (
          <span className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
            {product.discount}
          </span>
        )}

        <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-xs text-gray-800 text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 shadow-xs">
          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
          <span>{product.rating}</span>
        </div>
      </div>

      {/* Details */}
      <div className="p-3 flex flex-col flex-1 justify-between gap-2">
        <div onClick={() => onSelectProduct(product)} className="cursor-pointer space-y-1">
          <span className="text-[10px] font-semibold text-green-700 uppercase tracking-wide">
            {product.unit}
          </span>
          <h3 className="text-xs font-bold text-gray-800 line-clamp-2 leading-snug group-hover:text-green-600 transition">
            {product.name}
          </h3>
          <p className="text-[10px] text-gray-400 font-hindi truncate">
            {product.hindiName}
          </p>
        </div>

        {/* Price & Add Action */}
        <div className="flex items-center justify-between pt-1 border-t border-gray-50">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-sm font-extrabold text-gray-900">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-[10px] text-gray-400 line-through">₹{product.originalPrice}</span>
              )}
            </div>
          </div>

          <div>
            {quantityInCart === 0 ? (
              <button
                onClick={() => onAddToCart(product)}
                className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition shadow-xs flex items-center gap-1 active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            ) : (
              <div className="flex items-center bg-green-50 border border-green-200 rounded-xl overflow-hidden shadow-xs">
                <button
                  onClick={() => onUpdateQuantity(product.id, -1)}
                  className="p-1.5 text-green-700 hover:bg-green-100 transition"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="px-2.5 text-xs font-bold text-green-900">{quantityInCart}</span>
                <button
                  onClick={() => onUpdateQuantity(product.id, 1)}
                  className="p-1.5 text-green-700 hover:bg-green-100 transition"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
