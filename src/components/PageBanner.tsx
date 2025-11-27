import React from 'react';

interface PageBannerProps {
    title: string;
    subtitle?: string; // Tiêu đề phụ (Công ty Đấu giá...)
    backgroundImage?: string; // URL hình nền tùy chỉnh
    alignment?: 'left' | 'center'; // Căn chỉnh nội dung
}

export const PageBanner: React.FC<PageBannerProps> = ({ 
    title, 
    subtitle, 
    backgroundImage = "https://picsum.photos/seed/auction_banner/1920/200", // Hình nền mặc định
    alignment = 'left' 
}) => {
    const textAlignmentClass = alignment === 'left' ? 'text-left' : 'text-center';
    const contentPaddingClass = alignment === 'left' ? 'py-10 md:py-12 pl-4 md:pl-0' : 'py-10 md:py-12';
    
    return (
        <div className="relative bg-gradient-to-r from-red-800 to-red-600 text-white overflow-hidden shadow-md">
            {/* Background Image Overlay */}
            <div 
                className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-overlay" 
                style={{ backgroundImage: `url('${backgroundImage}')` }}
            ></div>
            
            {/* Content */}
            <div className={`container mx-auto relative z-10 ${textAlignmentClass} ${contentPaddingClass}`}>
                {subtitle && <span className="block text-sm font-medium mb-2 opacity-90">{subtitle}</span>}
                <h1 className="text-3xl md:text-4xl font-black">{title}</h1>
            </div>
        </div>
    );
};