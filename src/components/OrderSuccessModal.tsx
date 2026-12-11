import React from 'react';
import { CheckCircle2, Package, Truck, ArrowRight, Home } from 'lucide-react';
import { Order } from '../types';

interface OrderSuccessModalProps {
  order: Order;
  onViewOrders: () => void;
  onGoHome: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ order, onViewOrders, onGoHome }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white w-full max-w-sm rounded-3xl p-6 text-center space-y-5 shadow-2xl">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-1">
          <span className="text-xs bg-green-50 text-green-700 font-bold px-3 py-1 rounded-full border border-green-200">
            Order Successfully Placed!
          </span>
          <h2 className="text-xl font-extrabold text-gray-900 mt-2">Thank You for Shopping</h2>
          <p className="text-xs text-gray-500 font-hindi">"हर दिन की जरूरत, अब आपके मोबाइल पर।"</p>
        </div>

        {/* Order Info Card */}
        <div className="bg-gray-50 p-4 rounded-2xl text-left space-y-2 border border-gray-100">
          <div className="flex justify-between text-xs font-bold text-gray-800">
            <span>Order ID:</span>
            <span className="text-green-700">{order.id}</span>
          </div>
          <div className="flex justify-between text-xs text-gray-600">
            <span>Payment:</span>
            <span className="font-semibold">{order.paymentMethod}</span>
          </div>
          <div className="flex justify-between text-xs text-gray-600">
            <span>Items Count:</span>
            <span className="font-semibold">{order.items.reduce((acc, i) => acc + i.quantity, 0)} items</span>
          </div>
          <div className="flex justify-between text-xs text-gray-900 font-extrabold border-t border-gray-200 pt-2">
            <span>Total Paid:</span>
            <span>₹{order.finalAmount}</span>
          </div>
        </div>

        {/* Delivery Timeline info */}
        <div className="flex items-center gap-3 bg-green-50/70 p-3 rounded-2xl text-left">
          <div className="p-2 bg-green-600 text-white rounded-xl">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-green-900">Arriving in 15-20 mins</p>
            <p className="text-[10px] text-green-700">Delivering to {order.deliveryAddress.title}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-2">
          <button
            onClick={onViewOrders}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-2"
          >
            <Package className="w-4 h-4" />
            <span>View My Orders</span>
          </button>
          <button
            onClick={onGoHome}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    </div>
  );
};
