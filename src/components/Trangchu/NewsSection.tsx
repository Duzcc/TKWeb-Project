import React, { useState } from 'react';
import { ChevronsRight } from 'lucide-react';

interface NewsItem {
  id: string | number;
  title: string;
  category?: string;
  source?: string;
  date?: string;
}

interface NewsSectionProps {
  // Thay đổi kiểu dữ liệu props để nhận riêng 2 mảng
  newsData: NewsItem[];
  notifData: NewsItem[];
}

// Component cho một dòng tin tức/thông báo
const NewsRow: React.FC<{ item: NewsItem, isNewsTab: boolean }> = ({ item, isNewsTab }) => {
    const categoryDisplay = isNewsTab && item.category ? `[${item.category}]` : '';

    return (
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-red-200 pb-4 pt-4 group cursor-pointer hover:bg-red-50/50 transition-colors">
          <div className="flex items-start gap-3 w-full md:w-3/4">
            <ChevronsRight className="text-[#be1e2d] mt-1 flex-shrink-0" size={20} />
            <h3 className="text-gray-800 font-medium text-base group-hover:text-[#be1e2d] transition-colors">
              <span className="text-gray-500 font-normal text-sm mr-1">{categoryDisplay}</span>
              {item.title}
            </h3>
          </div>
          <div className="flex items-center gap-4 mt-2 md:mt-0 md:w-1/4 md:justify-end">
             {item.source && (
                 <span className="text-[#be1e2d] border border-[#be1e2d] bg-red-50 px-2 py-0.5 rounded-full text-xs font-bold whitespace-nowrap">
                    {isNewsTab ? item.source : "Thông báo"}
                 </span>
             )}
             <span className="text-gray-500 text-xs italic whitespace-nowrap">
                (Ngày đăng bài: {item.date})
             </span>
          </div>
        </div>
    );
};

const Pagination: React.FC<{ totalPages: number, currentPage: number }> = ({ totalPages, currentPage }) => {
    return (
        <div className="flex justify-center items-center mt-8 gap-1.5">
            <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-500 hover:bg-gray-100 transition-colors">
                &lt;
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#be1e2d] text-white font-bold text-sm shadow-sm">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-600 font-medium text-sm transition-colors">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-600 font-medium text-sm transition-colors">3</button>
            <span className="w-8 h-8 flex items-center justify-center text-gray-400 pb-2">...</span>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-600 font-medium text-sm transition-colors">
                {totalPages}
            </button>
             <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-300 text-gray-500 hover:bg-gray-100 transition-colors">
                &gt;
            </button>
        </div>
    );
}


export const NewsSection: React.FC<NewsSectionProps> = ({ newsData, notifData }) => {
  const [activeTab, setActiveTab] = useState<'news' | 'notif'>('news');

  const currentData = activeTab === 'news' ? newsData : notifData;
  const titleText = activeTab === 'news' ? "Tin tức" : "Thông báo";
  const totalPages = activeTab === 'news' ? 60 : 30; // Giả định số trang

  const getTabClass = (tabName: 'news' | 'notif') =>
    `px-6 py-3 font-bold text-sm rounded-t-lg transition-colors border-b-2 ${
      activeTab === tabName 
        ? 'bg-[#be1e2d] text-white border-[#be1e2d]' 
        : 'text-gray-500 hover:text-[#be1e2d] bg-white border-gray-200 hover:border-[#be1e2d]'
    }`;

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        
        {/* Tab Navigation */}
        <div className="flex gap-1 mb-6 border-b border-gray-200">
            <button onClick={() => setActiveTab('news')} className={getTabClass('news')}>Tin tức</button>
            <button onClick={() => setActiveTab('notif')} className={getTabClass('notif')}>Thông báo</button>
        </div>
        
        {/* Main Content Title */}
        <div className="w-full flex items-center">
             <div className={`inline-block px-6 py-3 font-bold text-lg text-white rounded-t-lg shadow-sm border-r-4 border-white ${activeTab === 'news' ? 'bg-[#be1e2d]' : 'bg-red-800'}`}>
                {titleText}
            </div>
            <div className="flex-grow border-b border-red-700 h-1"></div>
        </div>

        {/* List */}
        <div className="space-y-0 pb-4">
          {currentData.map((item) => (
            <NewsRow key={item.id} item={item} isNewsTab={activeTab === 'news'} />
          ))}
        </div>
        
        <Pagination totalPages={totalPages} currentPage={1}/>
      </div>
    </div>
  );
};
export default NewsSection;