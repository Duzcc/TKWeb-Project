import React, { useState } from 'react';
import { Search, Calendar } from 'lucide-react';
import type { NewsItem } from '../../../types';

interface NotificationArchiveProps {
    notifData: NewsItem[]; // Nhận dữ liệu thông báo
}

const NotificationRow: React.FC<{ item: NewsItem }> = ({ item }) => {
    // Tách ngày khỏi giờ (ví dụ: "16:34 25/11/2025" -> "25/11/2025")
    const dateOnly = item.date?.split(' ')[1] || ''; 
    
    return (
        <div className="flex border-b border-gray-100 py-3 items-center text-sm transition-colors hover:bg-red-50/50">
            <div className="w-1/6 px-4 text-gray-700 font-medium whitespace-nowrap">{dateOnly}</div> {/* Cột Thời gian */}
            <div className="w-4/6 px-4 text-gray-800 font-medium">{item.title}</div> {/* Cột Tên tài liệu */}
            <div className="w-1/6 px-4 text-center">
                <a href="#" className="text-[#be1e2d] font-bold cursor-pointer hover:underline whitespace-nowrap">
                    Tải xuống
                </a>
            </div>
        </div>
    );
};

const Pagination: React.FC<{ totalPages: number, currentPage: number }> = ({  }) => {
    const lastPage = 45;

    return (
        <div className="flex justify-end items-center mt-6">
            <div className="flex items-center gap-2 mr-4 text-sm">
                <span className="text-[#be1e2d] font-bold">Xem</span>
                <select className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none text-gray-700">
                    <option>10</option>
                    <option>20</option>
                    <option>50</option>
                </select>
            </div>
            <div className="flex gap-1">
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-500 hover:bg-gray-100 transition-colors">&lt;</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-[#be1e2d] text-white font-bold text-sm shadow-sm">1</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-600 font-medium text-sm hover:bg-gray-100">2</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-600 font-medium text-sm hover:bg-gray-100">3</button>
                <span className="w-8 h-8 flex items-center justify-center text-gray-400 pb-2">...</span>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-600 font-medium text-sm hover:bg-gray-100">{lastPage}</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-500 hover:bg-gray-100 transition-colors">&gt;</button>
            </div>
        </div>
    );
}

export const NotificationArchive: React.FC<NotificationArchiveProps> = ({ notifData }) => {
    return (
        <div className="bg-white py-10 min-h-[70vh]">
            <div className="container mx-auto px-4">
                
                {/* Search and Filter Bar */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="relative md:col-span-2">
                        <input 
                            type="text" 
                            placeholder="Tìm kiếm tài liệu" 
                            className="w-full border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-[#be1e2d] focus:ring-1 focus:ring-[#be1e2d] shadow-sm"
                        />
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                    </div>
                    
                    {/* Input Ngày Bắt đầu */}
                    <div className="relative">
                        <input 
                            type="text" 
                            placeholder="Tài liệu từ ngày" 
                            onFocus={(e) => e.currentTarget.type = 'date'}
                            onBlur={(e) => e.currentTarget.type = 'text'}
                            className="w-full border border-gray-300 rounded-lg py-2.5 px-4 text-sm text-gray-500 focus:outline-none focus:border-[#be1e2d] appearance-none cursor-pointer shadow-sm"
                        />
                        <Calendar size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"/>
                    </div>
                    
                    {/* Input Ngày Kết thúc */}
                    <div className="relative">
                        <input 
                            type="text" 
                            placeholder="Tài liệu đến ngày" 
                            onFocus={(e) => e.currentTarget.type = 'date'}
                            onBlur={(e) => e.currentTarget.type = 'text'}
                            className="w-full border border-gray-300 rounded-lg py-2.5 px-4 text-sm text-gray-500 focus:outline-none focus:border-[#be1e2d] appearance-none cursor-pointer shadow-sm"
                        />
                         <Calendar size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"/>
                    </div>
                </div>
                
                {/* Table Header */}
                <div className="flex bg-[#e5e5e5] text-gray-900 font-bold py-3 rounded-t-lg text-sm border border-gray-200">
                    <div className="w-1/6 px-4">Thời gian</div>
                    <div className="w-4/6 px-4">Tên tài liệu</div>
                    <div className="w-1/6 px-4 text-center"></div>
                </div>

                {/* List Items */}
                <div className="bg-white border border-t-0 border-gray-200 divide-y divide-gray-100">
                    {notifData.map(item => (
                        <NotificationRow key={item.id} item={item} />
                    ))}
                </div>

                <Pagination totalPages={45} currentPage={1}/>
            </div>
        </div>
    );
};
export default NotificationArchive;