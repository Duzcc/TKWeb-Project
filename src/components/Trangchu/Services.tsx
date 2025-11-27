import React from 'react';
import { Car, Home, Gavel } from 'lucide-react';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#fff9e6] py-16">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center">
        {/* Left Text */}
        <div className="lg:w-1/3 mb-10 lg:mb-0 pr-0 lg:pr-10">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Dịch vụ của chúng tôi</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Công ty Đấu giá hợp danh Việt Nam (Vietnam Partnerships Auction) là tổ chức hoạt động chuyên nghiệp trong lĩnh vực đấu giá tài sản.
          </p>
        </div>

        {/* Right Cards */}
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div
            onClick={() => onNavigate('cars')}
            className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
          >
            <div className="w-14 h-14 bg-[#be1e2d] rounded-2xl flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform">
              <Car size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#be1e2d] transition-colors">Đấu giá biển số xe</h3>
            <p className="text-gray-600 text-sm">
              Cơ hội sở hữu biển số xe đẹp, hợp phong thủy. Quy trình đấu giá công khai, tuân thủ quy định pháp luật.
            </p>
          </div>

          {/* Card 2 */}
          <div
            onClick={() => onNavigate('assets')}
            className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
          >
            <div className="w-14 h-14 bg-[#00cca3] rounded-2xl flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform">
              <Home size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#00cca3] transition-colors">Đấu giá tài sản</h3>
            <p className="text-gray-600 text-sm">
              Đấu giá đa dạng các loại tài sản khác như: tang vật, phương tiện vi phạm hành chính, tài sản thi hành án...
            </p>
          </div>

          {/* Card 3 - Special Border */}
          <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-[#be1e2d] cursor-pointer group">
            <div className="w-14 h-14 bg-[#ffc107] rounded-2xl flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform">
              <Gavel size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#ffc107] transition-colors">Dành cho các tổ chức</h3>
            <p className="text-gray-600 text-sm">
              Đăng ký sử dụng dịch vụ tổ chức đấu giá tài sản trực tuyến trên nền tảng của VPA.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
