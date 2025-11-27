import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Partners: React.FC = () => {
  return (
    <div className="py-12 bg-pink-50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">Đối tác</h2>
        
        <div className="flex items-center justify-center gap-4 md:gap-12 flex-wrap relative">
           {/* Navigation Buttons */}
           <button className="absolute left-0 md:left-4 w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-md hidden md:flex">
             <ChevronLeft size={24}/>
           </button>
           
           <div className="flex items-center gap-8 md:gap-16 overflow-x-auto no-scrollbar py-4 px-4 w-full justify-center">
               {/* Mock Logos - Using text for simplicity, usually these are SVGs */}
               <div className="h-12 flex items-center grayscale hover:grayscale-0 transition opacity-70 hover:opacity-100">
                  <span className="text-2xl font-black text-green-600 tracking-tighter">BIDV</span>
                  <span className="text-yellow-500 ml-1">✦</span>
               </div>
               
               <div className="h-16 w-16 bg-[#be1e2d] rounded flex items-center justify-center grayscale hover:grayscale-0 transition opacity-70 hover:opacity-100 text-white font-bold">
                  AGRIBANK
               </div>

               <div className="h-12 flex items-center grayscale hover:grayscale-0 transition opacity-70 hover:opacity-100">
                  <span className="text-2xl font-black text-blue-600">VietinBank</span>
               </div>

               <div className="h-12 flex items-center grayscale hover:grayscale-0 transition opacity-70 hover:opacity-100">
                  <span className="text-2xl font-bold text-green-700">Vietcombank</span>
               </div>
               
               <div className="h-12 flex items-center grayscale hover:grayscale-0 transition opacity-70 hover:opacity-100">
                   <span className="text-xl font-bold text-orange-500 flex items-center">▶ FPT Play</span>
               </div>
           </div>

           <button className="absolute right-0 md:right-4 w-10 h-10 rounded-full bg-[#be1e2d] flex items-center justify-center text-white hover:bg-red-700 shadow-md hidden md:flex">
             <ChevronRight size={24}/>
           </button>
        </div>
      </div>
    </div>
  );
};
export default Partners;