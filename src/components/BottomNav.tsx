import React from 'react';
import { Home, LayoutGrid, Search, ShoppingCart, User } from 'lucide-react';

export type TabType = 'home' | 'categories' | 'search' | 'cart' | 'profile';

interface BottomNavProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  cartCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onChangeTab, cartCount }) => {
  const tabs = [
    { id: 'home', label: 'Home', hindiLabel: 'होम', icon: Home },
    { id: 'categories', label: 'Categories', hindiLabel: 'श्रेणियां', icon: LayoutGrid },
    { id: 'search', label: 'Search', hindiLabel: 'खोजें', icon: Search },
    { id: 'cart', label: 'Cart', hindiLabel: 'कार्ट', icon: ShoppingCart, badge: cartCount },
    { id: 'profile', label: 'Profile', hindiLabel: 'प्रोफ़ाइल', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg">
      <div className="max-w-md mx-auto px-2 py-1 flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onChangeTab(tab.id as TabType)}
              className={`relative flex flex-col items-center py-1.5 px-3 rounded-xl transition-all duration-200 ${
                isActive ? 'text-green-600 scale-105' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.75]'}`} />
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-green-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] mt-1 font-semibold leading-none ${isActive ? 'text-green-700 font-bold' : 'text-gray-600'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
