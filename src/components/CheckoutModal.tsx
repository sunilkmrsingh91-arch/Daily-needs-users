import React, { useState } from 'react';
import { Address, CartItem } from '../types';
import { X, MapPin, CreditCard, Wallet, Banknote, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

interface CheckoutModalProps {
  cartItems: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  totalAmount: number;
  addresses: Address[];
  currentAddress: Address;
  onClose: () => void;
  onPlaceOrder: (selectedAddress: Address, paymentMethod: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  cartItems,
  subtotal,
  deliveryFee,
  discount,
  totalAmount,
  addresses,
  currentAddress,
  onClose,
  onPlaceOrder,
}) => {
  const [selectedAddr, setSelectedAddr] = useState<Address>(currentAddress);
  const [paymentMethod, setPaymentMethod] = useState<string>('UPI (Google Pay / PhonePe / Paytm)');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onPlaceOrder(selectedAddr, paymentMethod);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-white/90 backdrop-blur-md px-4 py-3 border-b border-gray-100 flex items-center justify-between z-10">
          <h3 className="text-sm font-extrabold text-gray-900">Complete Your Order</h3>
          <button onClick={onClose} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-6">
          {/* Delivery Address Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-gray-700 uppercase flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-green-600" />
                <span>Delivery Address</span>
              </h4>
              <span className="text-xs text-green-600 font-semibold cursor-pointer">Change</span>
            </div>

            <div className="bg-green-50/60 border border-green-200 rounded-2xl p-3.5 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-900">{selectedAddr.title} - {selectedAddr.fullName}</span>
                <span className="text-[10px] bg-green-200 text-green-800 font-bold px-2 py-0.5 rounded">Selected</span>
              </div>
              <p className="text-xs text-gray-600">{selectedAddr.fullAddress}, {selectedAddr.landmark}</p>
              <p className="text-[11px] text-gray-500">Phone: {selectedAddr.phone} | Pincode: {selectedAddr.pincode}</p>
            </div>
          </div>

          {/* Payment Method Section */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-gray-700 uppercase flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-green-600" />
              <span>Select Payment Method</span>
            </h4>

            <div className="space-y-2">
              {[
                { id: 'UPI (Google Pay / PhonePe / Paytm)', label: 'UPI (Google Pay, PhonePe, Paytm)', icon: Wallet },
                { id: 'Cash on Delivery', label: 'Cash on Delivery (COD)', icon: Banknote },
                { id: 'Credit / Debit Card', label: 'Credit / Debit Card', icon: CreditCard },
              ].map((method) => {
                const Icon = method.icon;
                const isSelected = paymentMethod === method.id;
                return (
                  <div
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition ${
                      isSelected ? 'border-green-600 bg-green-50/40 shadow-xs' : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${isSelected ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className={`text-xs font-bold ${isSelected ? 'text-green-900' : 'text-gray-800'}`}>
                          {method.label}
                        </p>
                        <p className="text-[10px] text-gray-500">Zero hidden fees, instant confirmation</p>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'border-green-600 bg-green-600' : 'border-gray-300'}`}>
                      {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bill Summary */}
          <div className="bg-gray-50 p-4 rounded-2xl space-y-2">
            <h4 className="text-xs font-bold text-gray-700 uppercase">Price Breakdown ({cartItems.length} items)</h4>
            <div className="flex justify-between text-xs text-gray-600">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-xs text-green-700 font-semibold">
                <span>Discount</span>
                <span>-₹{discount}</span>
              </div>
            )}
            <div className="flex justify-between text-xs text-gray-600">
              <span>Delivery Charges</span>
              <span>{deliveryFee === 0 ? <strong className="text-green-600">FREE</strong> : `₹${deliveryFee}`}</span>
            </div>
            <div className="border-t border-gray-200 pt-2 flex justify-between text-sm font-extrabold text-gray-900">
              <span>Total Amount</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>
        </div>

        {/* Footer Place Order Button */}
        <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4">
          <button
            disabled={isProcessing}
            onClick={handleCheckout}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 px-4 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isProcessing ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Placing Order...</span>
              </div>
            ) : (
              <>
                <span>Place Order (₹{totalAmount})</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
