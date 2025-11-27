import React from 'react';

const Banner: React.FC = () => {
  return (
    <section className="relative h-64 bg-gradient-to-r from-red-800 to-red-600 overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
             <img 
                src="https://picsum.photos/1200/400?random=2" 
                alt="Banner Background" 
                className="w-full h-full object-cover opacity-30 mix-blend-overlay"
             />
        </div>

        <div className="container mx-auto px-4 relative z-10 h-full flex flex-col justify-center">
            <h3 className="text-white text-lg font-semibold mb-2">Công ty Đấu giá Hợp danh Việt Nam</h3>
            <h2 className="text-white text-4xl md:text-5xl font-bold mb-6">Nâng tầm giá trị tài sản</h2>
            <div>
                <button className="bg-vpa-gold hover:bg-yellow-400 text-gray-900 font-bold py-3 px-6 rounded-md shadow-md transition-colors">
                    Liên hệ đấu giá tài sản
                </button>
            </div>
        </div>

        <div className="absolute right-10 bottom-0 z-10 hidden md:block">
             <img src="https://picsum.photos/300/300?grayscale" alt="Auction Items" className="h-56 object-contain mask-image-gradient" style={{ maskImage: 'linear-gradient(to top, black 80%, transparent 100%)'}} />
        </div>
    </section>
  );
};

export default Banner;