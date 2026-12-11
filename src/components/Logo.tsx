import React from 'react';
import { ShoppingBag, Leaf } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showTagline = false }) => {
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl',
  };

  return (
    <div className="flex items-center gap-2.5">
      <div className="relative flex items-center justify-center bg-gradient-to-br from-green-600 to-green-700 text-white rounded-xl p-2 shadow-md shadow-green-600/20">
        <ShoppingBag className={iconSizes[size]} />
        <div className="absolute -top-1 -right-1 bg-emerald-400 text-green-950 rounded-full p-0.5 shadow-sm">
          <Leaf className="w-3.5 h-3.5 fill-current" />
        </div>
      </div>
      <div>
        <div className={`font-extrabold tracking-tight text-gray-900 flex items-center gap-1.5 ${textSizes[size]}`}>
          Daily <span className="text-green-600">Needs</span>
        </div>
        {showTagline && (
          <p className="text-[10px] text-green-700 font-medium tracking-wide">
            हर दिन की जरूरत, अब आपके मोबाइल पर।
          </p>
        )}
      </div>
    </div>
  );
};
