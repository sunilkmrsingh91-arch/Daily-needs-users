import React, { useState } from 'react';
import { UserProfile, Order, Address } from '../../types';
import { User, Phone, Mail, MapPin, Package, HelpCircle, Info, LogOut, ChevronRight, ShieldCheck, Sparkles, X, Check } from 'lucide-react';

interface ProfileScreenProps {
  user: UserProfile;
  onUpdateUser: (updated: Partial<UserProfile>) => void;
  orders: Order[];
  addresses: Address[];
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  onUpdateUser,
  orders,
  addresses,
}) => {
  const [activeSubView, setActiveSubView] = useState<'main' | 'orders' | 'addresses' | 'support' | 'about' | 'login'>('main');
  const [loginPhone, setLoginPhone] = useState('');
  const [loginName, setLoginName] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginPhone.length < 10) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }
    setOtpSent(true);
    setOtp('1234');
    alert('Demo OTP sent: 1234');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === '1234') {
      onUpdateUser({
        isLoggedIn: true,
        phone: `+91 ${loginPhone}`,
        name: loginName || 'Rahul Sharma',
      });
      setActiveSubView('main');
      alert('Login successful!');
    } else {
      alert('Invalid OTP. Use 1234');
    }
  };

  const handleLogout = () => {
    onUpdateUser({ isLoggedIn: false });
    setActiveSubView('main');
  };

  if (activeSubView === 'login') {
    return (
      <div className="p-4 space-y-6 pb-24 animate-fade-in">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <h2 className="text-base font-extrabold text-gray-900">Login / Register</h2>
          <button onClick={() => setActiveSubView('main')} className="text-xs text-green-600 font-bold">
            Cancel
          </button>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-5 text-center">
          <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <User className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h3 className="text-lg font-extrabold text-gray-900">Welcome to Daily Needs</h3>
            <p className="text-xs text-green-700 font-hindi">"हर दिन की जरूरत, अब आपके मोबाइल पर।"</p>
          </div>

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Your Name</label>
                <input
                  type="text"
                  placeholder="Enter full name"
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-gray-900 focus:outline-none focus:border-green-600"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Mobile Number</label>
                <div className="flex rounded-xl overflow-hidden border border-gray-200 focus-within:border-green-600 bg-gray-50">
                  <span className="bg-gray-100 px-3 py-2.5 text-xs font-bold text-gray-600 flex items-center">+91</span>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="98765 43210"
                    value={loginPhone}
                    onChange={(e) => setLoginPhone(e.target.value)}
                    className="w-full bg-transparent px-3 py-2.5 text-xs font-semibold text-gray-900 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition"
              >
                Send Verification OTP
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Enter 4-Digit OTP (Demo: 1234)</label>
                <input
                  type="text"
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-center text-lg font-bold text-gray-900 tracking-widest focus:outline-none focus:border-green-600"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition"
              >
                Verify & Login
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  if (activeSubView === 'orders') {
    return (
      <div className="p-4 space-y-4 pb-24 animate-fade-in">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <h2 className="text-base font-extrabold text-gray-900">My Orders History</h2>
          <button onClick={() => setActiveSubView('main')} className="text-xs text-green-600 font-bold">
            Back
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-20 space-y-2">
            <Package className="w-12 h-12 text-gray-300 mx-auto" />
            <p className="text-sm font-bold text-gray-700">No orders placed yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((ord) => (
              <div key={ord.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs space-y-2">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <div>
                    <span className="text-xs font-bold text-green-700">{ord.id}</span>
                    <p className="text-[10px] text-gray-400">{ord.date}</p>
                  </div>
                  <span className="text-[10px] bg-green-50 text-green-700 font-bold px-2.5 py-1 rounded-full border border-green-200">
                    {ord.status}
                  </span>
                </div>

                <div className="space-y-1">
                  {ord.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-xs text-gray-600">
                      <span>{item.product.name} × {item.quantity}</span>
                      <span>₹{item.product.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-gray-50 text-xs font-extrabold text-gray-900">
                  <span>Total Amount Paid ({ord.paymentMethod}):</span>
                  <span className="text-green-700">₹{ord.finalAmount}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (activeSubView === 'addresses') {
    return (
      <div className="p-4 space-y-4 pb-24 animate-fade-in">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <h2 className="text-base font-extrabold text-gray-900">My Saved Addresses</h2>
          <button onClick={() => setActiveSubView('main')} className="text-xs text-green-600 font-bold">
            Back
          </button>
        </div>

        <div className="space-y-3">
          {addresses.map((addr) => (
            <div key={addr.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-900">{addr.title}</span>
                {addr.isDefault && <span className="text-[10px] bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded">Default</span>}
              </div>
              <p className="text-xs text-gray-600">{addr.fullAddress}, Landmark: {addr.landmark}</p>
              <p className="text-[11px] text-gray-400">Phone: {addr.phone} | Pincode: {addr.pincode}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeSubView === 'support') {
    return (
      <div className="p-4 space-y-4 pb-24 animate-fade-in">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <h2 className="text-base font-extrabold text-gray-900">Help & Support</h2>
          <button onClick={() => setActiveSubView('main')} className="text-xs text-green-600 font-bold">
            Back
          </button>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-3">
          <h3 className="text-xs font-bold text-gray-800 uppercase">Frequently Asked Questions</h3>
          <div className="space-y-2 text-xs">
            <div className="bg-gray-50 p-3 rounded-xl">
              <p className="font-bold text-gray-800">Q: What is the delivery time?</p>
              <p className="text-gray-600 mt-1">A: Orders are delivered within 15-20 minutes by our local delivery partners.</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-xl">
              <p className="font-bold text-gray-800">Q: How do I contact customer support?</p>
              <p className="text-gray-600 mt-1">A: You can WhatsApp us at +91 98765 43210 or call our toll-free helpline 1800-DAILY-NEEDS.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeSubView === 'about') {
    return (
      <div className="p-4 space-y-4 pb-24 animate-fade-in">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <h2 className="text-base font-extrabold text-gray-900">About Daily Needs</h2>
          <button onClick={() => setActiveSubView('main')} className="text-xs text-green-600 font-bold">
            Back
          </button>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs space-y-4 text-center">
          <div className="w-16 h-16 bg-green-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-md">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-extrabold text-gray-900">Daily Needs Customer App</h3>
            <p className="text-xs text-green-700 font-hindi">"हर दिन की जरूरत, अब आपके मोबाइल पर।"</p>
            <p className="text-[11px] text-gray-400">Version 0.0.1 (Android Edition)</p>
          </div>

          <div className="text-left bg-gray-50 p-4 rounded-2xl space-y-2 text-xs text-gray-600">
            <p className="font-bold text-gray-800">Future Integration Note:</p>
            <p className="leading-relaxed">
              This application is architected to seamlessly connect with the separate shopkeeper application <strong>"Daily Needs Management"</strong> in future cloud versions for real-time stock and order synchronization.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-5 pb-24 animate-fade-in">
      {/* Profile Header Card */}
      <div className="bg-gradient-to-br from-green-700 to-green-800 rounded-3xl p-5 text-white shadow-lg space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white font-extrabold text-xl border border-white/30">
            {user.name.charAt(0)}
          </div>
          <div>
            <h3 className="text-base font-extrabold">{user.name}</h3>
            <p className="text-xs text-green-200">{user.phone}</p>
            <span className="inline-block mt-1 text-[10px] bg-emerald-500/80 text-white font-bold px-2.5 py-0.5 rounded-full">
              {user.isLoggedIn ? 'Verified Customer' : 'Guest User'}
            </span>
          </div>
        </div>

        {!user.isLoggedIn ? (
          <button
            onClick={() => setActiveSubView('login')}
            className="w-full bg-white text-green-800 font-bold text-xs py-2.5 rounded-xl shadow-sm hover:bg-green-50 transition"
          >
            Login / Register with Mobile
          </button>
        ) : (
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs text-red-200 hover:text-white transition pt-1"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout account</span>
          </button>
        )}
      </div>

      {/* Menu Options List */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden divide-y divide-gray-50">
        {[
          { id: 'orders', label: 'My Orders', hindiLabel: 'मेरे ऑर्डर', icon: Package, onClick: () => setActiveSubView('orders') },
          { id: 'addresses', label: 'My Addresses', hindiLabel: 'मेरे पते', icon: MapPin, onClick: () => setActiveSubView('addresses') },
          { id: 'support', label: 'Help & Support', hindiLabel: 'सहायता', icon: HelpCircle, onClick: () => setActiveSubView('support') },
          { id: 'about', label: 'About Daily Needs', hindiLabel: 'डेली नीड्स के बारे में', icon: Info, onClick: () => setActiveSubView('about') },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              onClick={item.onClick}
              className="flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer transition"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-50 text-green-600 rounded-xl">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800">{item.label}</p>
                  <p className="text-[10px] text-gray-400 font-hindi">{item.hindiLabel}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          );
        })}
      </div>

      {/* Footer Tagline */}
      <div className="text-center py-2 space-y-1">
        <p className="text-xs font-bold text-green-700 font-hindi">"हर दिन की जरूरत, अब आपके मोबाइल पर।"</p>
        <p className="text-[10px] text-gray-400">Daily Needs Android App v0.0.1</p>
      </div>
    </div>
  );
};
