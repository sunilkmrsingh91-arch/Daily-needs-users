import React, { useState } from 'react';
import { Logo } from './Logo';
import { MapPin, Search, ShoppingCart, ChevronDown, Bell } from 'lucide-react';
import { Address } from '../types';

interface HeaderProps {
  currentAddress: Address;
  addresses: Address[];
  onSelectAddress: (addr: Address) => void;
  cartCount: number;
  onOpenCart: () => void;
  onGoToSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentAddress,
  addresses,
  onSelectAddress,
  cartCount,
  onOpenCart,
  onGoToSearch,
}) => {
  const [showAddressDropdown, setShowAddressDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-xs">
      <div className="max-w-md mx-auto px-4 py-3 flex flex-col gap-3">
        {/* Top row: Logo + Location & Cart */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => alert("Notification: Special 15% discount on Dairy & Fruits today!")}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition relative"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-green-600 rounded-full" />
            </button>

            <button
              onClick={onOpenCart}
              className="p-2.5 bg-green-50 text-green-700 hover:bg-green-100 rounded-xl transition relative flex items-center justify-center"
              title="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-green-600 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Delivery Location & Search row */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              onClick={() => setShowAddressDropdown(!showAddressDropdown)}
              className="flex items-center gap-1.5 text-left bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200 transition max-w-[170px]"
            >
              <MapPin className="w-4 h-4 text-green-600 shrink-0" />
              <div className="truncate">
                <p className="text-[10px] text-gray-500 font-semibold uppercase leading-tight">Delivery to</p>
                <p className="text-xs font-bold text-gray-800 truncate">{currentAddress.title} ({currentAddress.pincode})</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500 shrink-0 ml-auto" />
            </button>

            {/* Address Dropdown */}
            {showAddressDropdown && (
              <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-gray-100 z-50 p-2 space-y-1">
                <p className="text-[11px] font-bold text-gray-400 px-2 py-1">SELECT DELIVERY LOCATION</p>
                {addresses.map((addr) => (
                  <button
                    key={addr.id}
                    onClick={() => {
                      onSelectAddress(addr);
                      setShowAddressDropdown(false);
                    }}
                    className={`w-full text-left p-2 rounded-lg text-xs transition flex items-start gap-2 ${
                      addr.id === currentAddress.id ? 'bg-green-50 text-green-900 font-semibold' : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <MapPin className={`w-4 h-4 mt-0.5 shrink-0 ${addr.id === currentAddress.id ? 'text-green-600' : 'text-gray-400'}`} />
                    <div className="truncate">
                      <p className="font-bold">{addr.title}</p>
                      <p className="text-[11px] text-gray-500 truncate">{addr.fullAddress}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search bar shortcut */}
          <div
            onClick={onGoToSearch}
            className="flex-1 flex items-center gap-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 px-3 py-2 rounded-xl cursor-pointer transition text-gray-400"
          >
            <Search className="w-4 h-4 text-gray-500 shrink-0" />
            <span className="text-xs text-gray-500 truncate">Searchatta, milk, vegetables...</span>
          </div>
        </div>
      </div>
    </header>
  );
};
