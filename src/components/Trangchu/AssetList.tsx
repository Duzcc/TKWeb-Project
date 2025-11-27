
import React from 'react';
import type { Asset } from '../../../types';
import { Clock, DollarSign, Search } from 'lucide-react';
import { PageBanner } from '../../components/PageBanner';

interface AssetListProps {
  assets: Asset[];
}

export const AssetList: React.FC<AssetListProps> = ({ assets }) => {
  return (
    <div id="assets" className="py-16 bg-[#f8f9fa]">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Danh sách tài sản đấu giá</h2>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
            <div className="relative w-full md:w-1/2">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#be1e2d]" size={18} />
                <input type="text" placeholder="Tìm kiếm tài sản" className="w-full border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 focus:outline-none focus:border-[#be1e2d] text-sm bg-white shadow-sm" />
            </div>
             <button className="bg-[#be1e2d] text-white px-8 py-2.5 rounded-full font-bold text-sm shadow-md hover:bg-[#a01825]">Xem thêm</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {assets.map((asset) => (
            <div key={asset.id} className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group">
              <div className="relative h-48 overflow-hidden">
                <img src={asset.image} alt={asset.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-2 left-2 bg-yellow-400 text-red-700 p-1 rounded-full shadow-md">
                     <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Flag_of_Vietnam.svg/2000px-Flag_of_Vietnam.svg.png" className="w-6 h-6 rounded-full object-cover border border-white" alt="icon"/>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-800 text-sm mb-4 line-clamp-2 h-10">{asset.title}</h3>
                
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                    <DollarSign size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Giá khởi điểm</p>
                    <p className="text-[#be1e2d] font-bold text-base">{asset.startPrice}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Clock size={16} className="text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Thời gian đấu giá</p>
                      <p className="text-gray-800 font-medium text-sm">{asset.auctionTime}</p>
                    </div>
                  </div>
                   <div className="flex items-start gap-2">
                    <Clock size={16} className="text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500">Thời gian đăng ký</p>
                      <p className="text-gray-800 font-medium text-sm">{asset.registerTime}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-end mt-6">
            <div className="flex gap-1">
                 <button className="w-8 h-8 flex items-center justify-center rounded bg-[#be1e2d] text-white font-bold text-sm">1</button>
            </div>
        </div>
      </div>
    </div>
  );
};
export default AssetList;