import React, { useState } from 'react';
import { CartItem, Product } from '../../types';
import { ShoppingCart, Plus, Minus, Trash2, ArrowRight, Tag, ShieldCheck } from 'lucide-react';

interface CartScreenProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onOpenCheckout: () => void;
  onGoHome: () => void;
}

export const CartScreen: React.FC<CartScreenProps> = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
  onGoHome,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>('DAILY10');

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discount = appliedCoupon ? Math.round(subtotal * 0.1) : 0;
  const deliveryFee = subtotal > 299 || subtotal === 0 ? 0 : 25;
  const totalAmount = Math.max(0, subtotal - discount + deliveryFee);

  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleApplyCoupon = (code: string) => {
    if (code.trim().toUpperCase() === 'DAILY10' || code.trim().toUpperCase() === 'FRESH20') {
      setAppliedCoupon(code.toUpperCase());
      alert(`Coupon ${code.toUpperCase()} applied successfully!`);
    } else {
      alert('Invalid coupon code. Try DAILY10');
    }
  };

  return (
    <div className="flex flex-col h-full pb-28 animate-fade-in">
      {/* Header */}
      <div className="bg-white px-4 py-3 border-b border-gray-100 sticky top-12 z-20 shadow-xs flex items-center justify-between">
        <div>
          <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-green-600" />
            <span>My Shopping Cart</span>
          </h2>
          <p className="text-xs text-gray-500 font-hindi">({totalCount} items in cart)</p>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 px-4 space-y-4">
          <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <ShoppingCart className="w-10 h-10" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-gray-900">Your Cart is Empty</h3>
            <p className="text-xs text-gray-400 max-w-xs mx-auto">
              Add fresh groceries, vegetables, dairy and snacks to get started.
            </p>
          </div>
          <button
            onClick={onGoHome}
            className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-6 py-3 rounded-xl shadow-md transition"
          >
            Start Shopping Now
          </button>
        </div>
      ) : (
        <div className="p-4 space-y-4">
          {/* Cart Items List */}
          <div className="space-y-3">
            {cartItems.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-2xl p-3 border border-gray-100 shadow-xs flex items-center gap-3"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 object-contain bg-gray-50 rounded-xl p-1 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-semibold text-green-700 uppercase">{item.product.unit}</span>
                  <h4 className="text-xs font-bold text-gray-900 truncate">{item.product.name}</h4>
                  <p className="text-[10px] text-gray-400 font-hindi">{item.product.hindiName}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-extrabold text-gray-900">₹{item.product.price}</span>
                    {item.product.originalPrice > item.product.price && (
                      <span className="text-[10px] text-gray-400 line-through">₹{item.product.originalPrice}</span>
                    )}
                  </div>
                </div>

                {/* Quantity & Delete Controls */}
                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="text-gray-400 hover:text-red-500 transition p-1"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="flex items-center bg-green-50 border border-green-200 rounded-xl overflow-hidden shadow-xs">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, -1)}
                      className="p-1 text-green-700 hover:bg-green-100 transition"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-2 text-xs font-bold text-green-900">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, 1)}
                      className="p-1 text-green-700 hover:bg-green-100 transition"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Coupon Code Section */}
          <div className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-xs space-y-2">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-green-600" />
              <span className="text-xs font-bold text-gray-800 uppercase">Apply Promo Code</span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter coupon (e.g. DAILY10)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-900 uppercase focus:outline-none focus:border-green-600"
              />
              <button
                onClick={() => handleApplyCoupon(couponCode)}
                className="bg-green-600 hover:bg-green-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition shadow-xs"
              >
                Apply
              </button>
            </div>
            {appliedCoupon && (
              <p className="text-[11px] text-green-700 font-semibold flex items-center gap-1">
                <span>Coupon {appliedCoupon} applied (10% OFF discount)</span>
              </p>
            )}
          </div>

          {/* Bill Summary */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-2.5">
            <h4 className="text-xs font-bold text-gray-700 uppercase">Bill Summary</h4>
            <div className="flex justify-between text-xs text-gray-600">
              <span>Items Total ({totalCount} items)</span>
              <span>₹{subtotal}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-xs text-green-700 font-semibold">
                <span>Promo Discount</span>
                <span>-₹{discount}</span>
              </div>
            )}
            <div className="flex justify-between text-xs text-gray-600">
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? <strong className="text-green-600">FREE (Orders above ₹299)</strong> : `₹${deliveryFee}`}</span>
            </div>
            <div className="border-t border-gray-100 pt-2 flex justify-between text-sm font-extrabold text-gray-900">
              <span>Grand Total</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>

          {/* Proceed to Checkout Button */}
          <div className="pt-2">
            <button
              onClick={onOpenCheckout}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-extrabold py-3.5 px-4 rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout (₹{totalAmount})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
