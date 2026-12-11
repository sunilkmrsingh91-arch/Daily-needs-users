import React, { useState } from 'react';
import { Product } from '../../types';
import { ProductCard } from '../ProductCard';
import { Search, X, History, Sparkles } from 'lucide-react';

interface SearchScreenProps {
  products: Product[];
  cartItemsMap: { [productId: string]: number };
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({
  products,
  cartItemsMap,
  onAddToCart,
  onUpdateQuantity,
  onSelectProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Atta', 'Milk', 'Tomato', 'Maggi', 'Chocolate', 'Salt'
  ]);

  const searchResults = searchQuery.trim() === ''
    ? []
    : products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.hindiName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const handleRecentClick = (term: string) => {
    setSearchQuery(term);
  };

  const clearRecent = () => {
    setRecentSearches([]);
  };

  return (
    <div className="flex flex-col h-full pb-24 animate-fade-in">
      {/* Search Bar Header */}
      <div className="bg-white px-4 py-3 border-b border-gray-100 sticky top-12 z-20 shadow-xs space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-green-600" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search atta, milk, vegetables, snacks..."
            className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-10 pr-10 py-2.5 text-xs font-semibold text-gray-900 focus:outline-none focus:border-green-600 focus:bg-white transition"
            autoFocus
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 p-1 text-gray-400 hover:text-gray-600 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Recent Searches Chips */}
        {recentSearches.length > 0 && searchQuery === '' && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                <History className="w-3 h-3" />
                <span>Recent Searches</span>
              </span>
              <button onClick={clearRecent} className="text-[10px] text-green-600 font-semibold">
                Clear
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {recentSearches.map((term, i) => (
                <button
                  key={i}
                  onClick={() => handleRecentClick(term)}
                  className="bg-gray-50 hover:bg-green-50 hover:text-green-800 text-gray-700 text-xs font-semibold px-3 py-1.5 rounded-xl border border-gray-200 transition"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Results / Empty state */}
      <div className="p-4 space-y-4">
        {searchQuery === '' ? (
          <div className="text-center py-20 space-y-4">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
              <Sparkles className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-extrabold text-gray-900">Find What You Need</h3>
              <p className="text-xs text-gray-400 max-w-xs mx-auto">
                Search among 100+ daily essentials, dairy, fresh vegetables and snacks.
              </p>
            </div>
          </div>
        ) : searchResults.length === 0 ? (
          <div className="text-center py-20 space-y-3">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-sm font-bold text-gray-800">No products found for "{searchQuery}"</h3>
            <p className="text-xs text-gray-400">Try searching for atta, milk, salt, or fruits.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Search Results ({searchResults.length})
            </p>
            <div className="grid grid-cols-2 gap-3">
              {searchResults.map((product) => (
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
        )}
      </div>
    </div>
  );
};
