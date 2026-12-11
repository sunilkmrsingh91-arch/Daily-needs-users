import React from 'react';
import { Wifi, Battery, Signal, Smartphone, Maximize2 } from 'lucide-react';

interface AndroidFrameProps {
  children: React.ReactNode;
  isFrameMode: boolean;
  onToggleFrame: () => void;
}

export const AndroidFrame: React.FC<AndroidFrameProps> = ({ children, isFrameMode, onToggleFrame }) => {
  const currentTime = '9:41';

  if (!isFrameMode) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center">
        {/* Top Control Bar */}
        <div className="w-full bg-white border-b border-gray-200 px-4 py-2.5 flex items-center justify-between shadow-xs z-50">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-green-600 rounded-full animate-ping" />
            <span className="text-xs font-extrabold text-gray-900">Daily Needs - Android Customer App v0.0.1</span>
          </div>
          <button
            onClick={onToggleFrame}
            className="flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-lg border border-green-200 transition"
          >
            <Smartphone className="w-4 h-4" />
            <span>Switch to Android Phone View</span>
          </button>
        </div>

        <div className="w-full max-w-md bg-white min-h-screen shadow-xl relative flex flex-col">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-green-950 flex flex-col items-center justify-center p-4 sm:p-6">
      {/* Top Toolbar */}
      <div className="mb-4 flex items-center justify-between w-full max-w-sm px-2 text-white">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
          <span className="text-xs font-bold tracking-tight">Android Device Simulator</span>
        </div>
        <button
          onClick={onToggleFrame}
          className="flex items-center gap-1 text-xs font-bold bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg backdrop-blur-md transition border border-white/20"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Full View</span>
        </button>
      </div>

      {/* Phone Outer Shell */}
      <div className="relative w-full max-w-[380px] h-[780px] bg-black rounded-[48px] p-3 shadow-2xl border-4 border-gray-700 flex flex-col">
        {/* Android Speaker Notch / Camera Island */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-50 flex items-center justify-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gray-900 border border-gray-800" />
          <div className="w-12 h-1.5 rounded-full bg-gray-900" />
        </div>

        {/* Inner Screen Container */}
        <div className="relative w-full h-full bg-white rounded-[38px] overflow-hidden flex flex-col shadow-inner">
          {/* Android Status Bar */}
          <div className="bg-white px-6 pt-3 pb-1 flex items-center justify-between text-xs font-bold text-gray-800 z-40 select-none">
            <span>{currentTime}</span>
            <div className="flex items-center gap-2 text-gray-700">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4" />
            </div>
          </div>

          {/* Scrollable App Content */}
          <div className="flex-1 overflow-y-auto no-scrollbar relative flex flex-col">
            {children}
          </div>

          {/* Android Bottom Home Bar Indicator */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-300 rounded-full z-50 pointer-events-none" />
        </div>
      </div>

      <p className="text-[11px] text-gray-400 mt-3 text-center">
        Daily Needs Customer App • Built for Android APK export & GitHub Actions
      </p>
    </div>
  );
};
