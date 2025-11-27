import React from 'react';
import { DollarSign, Truck, Gavel } from 'lucide-react';

const StatItem: React.FC<{ value: string; label: string; icon: React.ReactNode }> = ({ value, label, icon }) => (
    <div className="text-center p-6 border border-gray-100 rounded-lg bg-white shadow-sm hover:shadow-md transition">
        <div className="w-12 h-12 mx-auto mb-4 text-[#be1e2d]">{icon}</div>
        <div className="text-3xl font-black text-[#be1e2d]">{value}</div>
        <p className="text-gray-600 font-medium">{label}</p>
    </div>
);

export const VpaStats: React.FC = () => {
    return (
        <div className="bg-gray-50 py-12">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Những con số nổi bật</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    
                    {/* Stat 1 */}
                    <div className="flex flex-col items-center justify-center">
                        <p className="text-5xl font-black text-[#be1e2d]">1.000 tỷ+</p>
                        <p className="text-gray-600">Giá trị tài sản đã đấu giá</p>
                    </div>

                    {/* Stat 2 */}
                    <div className="flex flex-col items-center justify-center">
                        <p className="text-5xl font-black text-[#be1e2d]">500.000+</p>
                        <p className="text-gray-600">Biển số công bố đấu giá</p>
                    </div>
                    
                    {/* Stat 3 */}
                    <div className="flex flex-col items-center justify-center">
                         <p className="text-5xl font-black text-[#be1e2d]">17.000+</p>
                         <p className="text-gray-600">Cuộc đấu giá đã diễn ra</p>
                    </div>
                </div>
            </div>
        </div>
    );
};