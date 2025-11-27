import React, { useState } from 'react';
import { Search, Phone, Menu, X } from 'lucide-react';

interface HeaderProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navClass = (page: string) =>
    `cursor-pointer transition-colors ${activePage === page ? 'text-[#be1e2d] font-bold' : 'hover:text-[#be1e2d]'}`;

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  }

  return (
    <header className="w-full">
      {/* Top Bar with Ticker */}
      <div className="bg-[#8b1818] text-white text-xs py-2 px-4 flex justify-between items-center">
        <div className="overflow-hidden w-full max-w-4xl whitespace-nowrap">
          <div className="inline-block animate-marquee pl-4">
            33.33, 68AA-888.88, 49AA-888.88, 47AD-444.44, 74H-024.68, 22H-024.68, 29E-444.40, 29E-433.33, 29E-444.47, 29E-411.11.
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 font-bold ml-4 whitespace-nowrap bg-white text-[#8b1818] px-3 py-1 rounded-full">
          <Phone size={14} fill="#8b1818" />
          <span>1900.0555.15</span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-red-600 rounded-md flex items-center justify-center transform rotate-45">
              <div className="w-6 h-6 bg-white transform -rotate-45" style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}></div>
            </div>
            <span className="text-3xl font-bold text-[#be1e2d]">VPA</span>
          </div>

          {/* Nav Links - Desktop */}
          <nav className="hidden lg:flex items-center gap-6 font-medium text-gray-700 text-sm xl:text-base">
            <span onClick={() => handleNavClick('home')} className={navClass('home')}>Trang chủ</span>
            <span onClick={() => handleNavClick('cars')} className={navClass('cars')}>Đấu giá biển số xe ô tô</span>
            <span onClick={() => handleNavClick('motorbikes')} className={navClass('motorbikes')}>Đấu giá biển số xe máy</span>
            <span onClick={() => handleNavClick('assets')} className={navClass('assets')}>Đấu giá tài sản</span>
            <span onClick={() => handleNavClick('news')} className={navClass('news')}>Tin tức</span>
            <span onClick={() => handleNavClick('notifications')} className={navClass('notifications')}>Kế hoạch</span>
            <span onClick={() => handleNavClick('about')} className={navClass('about')}>Giới thiệu</span>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center relative">
            <input
              type="text"
              placeholder="Tìm biển số"
              className="border border-gray-300 rounded-full py-1.5 pl-9 pr-4 text-sm focus:outline-none focus:border-[#be1e2d] w-48 lg:w-64"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          </div>

          {/* Mobile Menu Icon */}
          <button className="lg:hidden text-gray-700" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full left-0 z-50 shadow-lg">
            <div className="flex flex-col p-4 space-y-4 font-medium text-gray-700">
              <span onClick={() => handleNavClick('home')} className={navClass('home')}>Trang chủ</span>
              <span onClick={() => handleNavClick('cars')} className={navClass('cars')}>Đấu giá biển số xe ô tô</span>
              <span onClick={() => handleNavClick('motorbikes')} className={navClass('motorbikes')}>Đấu giá biển số xe máy</span>
              <span onClick={() => handleNavClick('assets')} className={navClass('assets')}>Đấu giá tài sản</span>
              <span onClick={() => handleNavClick('news')} className={navClass('news')}>Tin tức</span>
              <span onClick={() => handleNavClick('notifications')} className={navClass('notifications')}>Kế hoạch</span>
              <span onClick={() => handleNavClick('about')} className={navClass('about')}>Giới thiệu</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
export default Header;