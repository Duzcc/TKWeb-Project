import React from 'react';
import { Hero } from './Trangchu/Hero';
import { Services } from './Trangchu/Services';
import { NewsSection } from './Trangchu/NewsSection';
import { Partners } from './Trangchu/Partners';
import type { NewsItem } from '../../types';
import { AboutIntro } from './Gioithieu/AboutIntro';
import { VpaStats } from './Gioithieu/VpaStats';
import { PolicySections } from './Gioithieu/PolicySections';

interface HomeProps {
    onNavigate: (page: string) => void;
    newsData: NewsItem[];
    notifData: NewsItem[]; 
}

export const Home: React.FC<HomeProps> = ({ onNavigate, newsData, notifData }) => {
    return (
        <>
            <Hero />
            <Services onNavigate={onNavigate} />

            {/* Banner Strip */}
            <div className="relative bg-gradient-to-r from-red-800 to-red-600 py-16 text-white text-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/bg3/1920/400')] opacity-20 bg-cover mix-blend-overlay"></div>
                <div className="container mx-auto relative z-10 px-4">
                    <span className="block text-sm font-medium mb-2 opacity-90">Công ty Đấu giá Hợp danh Việt Nam</span>
                    <h2 className="text-4xl md:text-5xl font-black mb-6">Nâng tầm giá trị tài sản</h2>
                    <button
                        onClick={() => onNavigate('assets')}
                        className="bg-[#fbb03b] text-[#8b0000] px-6 py-3 rounded-md font-bold hover:bg-yellow-400 transition shadow-lg"
                    >
                        Liên hệ đấu giá tài sản
                    </button>
                </div>
            </div>

            {/* Khối Tin tức/Thông báo */}
            <NewsSection newsData={newsData} notifData={notifData} /> 
            
            <section id="home-about" className="bg-white border-t border-gray-100">
                <AboutIntro />
                <VpaStats />
                <PolicySections />
            </section>
            
            {/* Khối Đối tác */}
            <Partners />
        </>
    );
};