import React from 'react';
import { Product } from '../types';
import { X, Star, ShieldCheck, Truck, RefreshCw, Plus, Minus, ShoppingBag } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product;
  quantityInCart: number;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  quantityInCart,
  onClose,
  onAddToCart,
  onUpdateQuantity,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
        {/* Header bar */}
        <div className="sticky top-0 bg-white/90 backdrop-blur-md px-4 py-3 border-b border-gray-100 flex items-center justify-between z-10">
          <span className="text-xs font-bold text-green-700 uppercase">{product.categoryName}</span>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image view */}
        <div className="relative bg-gray-50 p-6 flex items-center justify-center h-64">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-full max-w-full object-contain drop-shadow-md"
          />
          {product.discount && (
            <span className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-lg shadow-sm">
              {product.discount}
            </span>
          )}
        </div>

        {/* Content details */}
        <div className="p-5 space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-md">
                {product.unit}
              </span>
              <div className="flex items-center gap-1 bg-amber-50 text-amber-800 px-2.5 py-1 rounded-md text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>{product.rating}</span>
                <span className="text-gray-400 font-normal">({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <h2 className="text-lg font-extrabold text-gray-900 mt-2">{product.name}</h2>
            <p className="text-xs text-gray-500 font-hindi">{product.hindiName}</p>
          </div>

          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-2xl font-extrabold text-gray-900">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-gray-400 line-through">₹{product.originalPrice}</span>
            )}
            <span className="text-xs text-green-600 font-semibold ml-2">Inclusive of all taxes</span>
          </div>

          <div className="border-t border-b border-gray-100 py-3 space-y-2">
            <h4 className="text-xs font-bold text-gray-700 uppercase">Product Details</h4>
            <p className="text-xs text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="bg-gray-50 p-2.5 rounded-xl text-center flex flex-col items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-green-600 mb-1" />
              <span className="text-[10px] font-bold text-gray-700">100% Genuine</span>
            </div>
            <div className="bg-gray-50 p-2.5 rounded-xl text-center flex flex-col items-center justify-center">
              <Truck className="w-5 h-5 text-green-600 mb-1" />
              <span className="text-[10px] font-bold text-gray-700">Fast Delivery</span>
            </div>
            <div className="bg-gray-50 p-2.5 rounded-xl text-center flex flex-col items-center justify-center">
              <RefreshCw className="w-5 h-5 text-green-600 mb-1" />
              <span className="text-[10px] font-bold text-gray-700">Easy Returns</span>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4 flex items-center justify-between gap-4 mt-auto">
          <div>
            <p className="text-[10px] text-gray-500 font-medium">Total Price</p>
            <p className="text-lg font-extrabold text-gray-900">₹{product.price}</p>
          </div>

          <div className="flex-1 max-w-[200px]">
            {quantityInCart === 0 ? (
              <button
                onClick={() => onAddToCart(product)}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
            ) : (
              <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-4 py-2">
                <button
                  onClick={() => onUpdateQuantity(product.id, -1)}
                  className="p-1 text-green-700 hover:bg-green-100 rounded-lg transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-green-900">{quantityInCart} in cart</span>
                <button
                  onClick={() => onUpdateQuantity(product.id, 1)}
                  className="p-1 text-green-700 hover:bg-green-100 rounded-lg transition"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
