import React from 'react';
import { Phone, Facebook } from 'lucide-react';

const StickyContact: React.FC = () => {
  return (
    <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-3">
      <a href="#" className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all hover:scale-110 flex items-center justify-center w-12 h-12">
        <Facebook size={24} fill="white" />
      </a>
      <a href="#" className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition-all hover:scale-110 flex items-center justify-center w-12 h-12">
        {/* Zalo isn't in Lucide, using MessageCircle as proxy */}
        <div className="font-bold text-xs">Zalo</div>
      </a>
      <a href="tel:1900055515" className="bg-teal-500 hover:bg-teal-600 text-white p-3 rounded-full shadow-lg transition-all hover:scale-110 flex items-center justify-center w-12 h-12 animate-bounce">
        <Phone size={24} fill="white" />
      </a>
    </div>
  );
};

export default StickyContact;