import React, { useEffect } from 'react';
import { Logo } from './Logo';
import { Sparkles, ShieldCheck, Truck } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2200);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-between p-6 animate-fade-in">
      <div className="w-full flex justify-end">
        <span className="text-xs bg-green-50 text-green-700 font-semibold px-3 py-1 rounded-full border border-green-200">
          Android Edition v0.0.1
        </span>
      </div>

      <div className="flex flex-col items-center text-center space-y-6 -mt-10">
        <div className="transform scale-125 transition-transform duration-700 animate-bounce">
          <Logo size="lg" />
        </div>

        <div className="space-y-2 max-w-xs">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Daily Needs</h1>
          <p className="text-sm font-medium text-green-700 font-hindi">
            "हर दिन की जरूरत, अब आपके मोबाइल पर।"
          </p>
        </div>

        {/* Feature Pills */}
        <div className="flex items-center gap-3 pt-4">
          <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
            <Truck className="w-3.5 h-3.5 text-green-600" />
            <span>Fast Delivery</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
            <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
            <span>100% Fresh</span>
          </div>
        </div>
      </div>

      {/* Loading bar & footer */}
      <div className="w-full max-w-xs space-y-6 pb-4">
        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
          <div className="bg-green-600 h-full rounded-full animate-[shimmer_1.5s_infinite] w-full origin-left animate-[progress_2s_ease-in-out_infinite]" />
        </div>
        <p className="text-[11px] text-gray-400 text-center">
          Preparing your grocery store...
        </p>
      </div>
    </div>
  );
};
