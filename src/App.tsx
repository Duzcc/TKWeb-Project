import React, { useState } from 'react';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { Footer } from './components/Footer';
import { CarAuctionSection } from './components/Oto/CarAuctionSection';
import { AuctionTable } from './components/Xemay/AuctionTable'; 
import { AssetList } from './components/Trangchu/AssetList';
import { NewsSection } from './components/Trangchu/NewsSection';
import FloatingActions from './components/Trangchu/FloatingActions';
import { NotificationArchive } from './components/KeHoach/NotificationArchive';
import { carPlates, motorbikePlates, assets, newsData, notifData } from '../constants';
import { AboutPage } from './components/Gioithieu/AboutPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} newsData={newsData} notifData={notifData} />;
      case 'cars':
        return (
          <div className="min-h-[60vh] bg-white">
            <div className="container mx-auto px-4 pt-8">
              <h1 className="text-2xl font-bold text-[#be1e2d] mb-4">Danh sách biển số</h1>
            </div>
            <CarAuctionSection data={carPlates} />
          </div>
        );
      case 'motorbikes':
        return (
          <div className="min-h-[60vh] bg-white pt-8">
            <div className="container mx-auto px-4 mb-4">
              <h1 className="text-2xl font-bold text-[#be1e2d]">Danh sách biển số</h1>
            </div>
            <AuctionTable
              id="motorbikes-page"
              title="Đấu giá biển số mô tô, xe gắn máy"
              data={motorbikePlates}
            />
          </div>
        );
      case 'assets':
        return (
          <div className="min-h-[60vh] bg-[#f8f9fa] pt-8">
            <AssetList assets={assets} />
          </div>
        );
      case 'news':
        return (
          <div className="min-h-[60vh] bg-white pt-8">
            <NewsSection newsData={newsData} notifData={notifData} />
          </div>
        )
        
        case 'notifications':
        return (
          <div className="min-h-[60vh] bg-white">
            <NotificationArchive notifData={notifData} />
          </div>
        );
      case 'about':
        return (
          <div className="min-h-[60vh] bg-white pt-8">
            <AboutPage />
          </div>
        );
      default:
        return <Home onNavigate={setCurrentPage} newsData={newsData} notifData={notifData} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#333] flex flex-col justify-between">
      <Header activePage={currentPage} onNavigate={setCurrentPage} />

      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;