import React, { useState } from 'react';
import { Category, Product } from '../../types';
import { ProductCard } from '../ProductCard';
import { LayoutGrid, Check } from 'lucide-react';

interface CategoriesScreenProps {
  categories: Category[];
  products: Product[];
  selectedCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
  cartItemsMap: { [productId: string]: number };
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onSelectProduct: (product: Product) => void;
}

export const CategoriesScreen: React.FC<CategoriesScreenProps> = ({
  categories,
  products,
  selectedCategoryId,
  onSelectCategory,
  cartItemsMap,
  onAddToCart,
  onUpdateQuantity,
  onSelectProduct,
}) => {
  const filteredProducts =
    selectedCategoryId === 'all'
      ? products
      : products.filter((p) => p.categoryId === selectedCategoryId);

  const activeCategory = categories.find((c) => c.id === selectedCategoryId);

  return (
    <div className="flex flex-col h-full pb-24 animate-fade-in">
      {/* Top Header */}
      <div className="bg-white px-4 py-3 border-b border-gray-100 sticky top-12 z-20 shadow-xs">
        <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
          <LayoutGrid className="w-5 h-5 text-green-600" />
          <span>Product Categories ({categories.length})</span>
        </h2>
        <p className="text-xs text-gray-500 font-hindi">हर दिन की जरूरत के सभी उत्पाद</p>
      </div>

      {/* Categories Horizontal Selector */}
      <div className="bg-white border-b border-gray-100 py-3 px-4 overflow-x-auto no-scrollbar shadow-xs">
        <div className="flex gap-2.5">
          <button
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
              selectedCategoryId === 'all'
                ? 'bg-green-600 text-white shadow-md shadow-green-600/20'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Items ({products.length})
          </button>
          {categories.map((cat) => {
            const isSelected = selectedCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-green-600 text-white shadow-md shadow-green-600/20'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'}`}>
                  {cat.itemCount}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            {activeCategory ? activeCategory.name : 'All Products'} ({filteredProducts.length} items)
          </h3>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto">
              <LayoutGrid className="w-8 h-8" />
            </div>
            <p className="text-sm font-bold text-gray-800">No products found in this category</p>
            <p className="text-xs text-gray-400">Check back later or browse other categories.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((product) => (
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
        )}
      </div>
    </div>
  );
};
