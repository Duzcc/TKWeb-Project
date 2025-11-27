
import React from 'react';
import { Facebook, Phone } from 'lucide-react';

export const FloatingActions: React.FC = () => {
  return (
    <div className="fixed right-4 bottom-24 md:bottom-1/2 md:translate-y-1/2 flex flex-col gap-3 z-50">
      <a href="#" className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
        <Facebook size={24} />
      </a>
      <a href="#" className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform font-bold text-[10px]">
        Zalo
      </a>
      <a href="#" className="w-12 h-12 bg-[#00cca3] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform animate-pulse">
        <Phone size={24} />
      </a>
    </div>
  );
};
export default FloatingActions;