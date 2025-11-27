import React from 'react';

const PolicyCard: React.FC<{ title: string; linkText: string }> = ({ title, linkText }) => (
    <div className="p-4 md:p-6 border-b border-gray-300 md:border-r md:border-b-0 last:border-r-0">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <a href="#" className="text-[#be1e2d] hover:underline transition-colors">
            {linkText}
        </a>
    </div>
);

export const PolicySections: React.FC = () => {
    return (
        <div className="py-12 border-t border-gray-200">
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 text-center mb-10">
                    <PolicyCard title="Chính sách bảo mật" linkText="Chính sách bảo mật" />
                    <PolicyCard title="Điều khoản sử dụng" linkText="Điều khoản sử dụng" />
                    <PolicyCard title="Quy chế hoạt động" linkText="Quy chế hoạt động" />
                </div>

                <div className="border-t border-gray-300 pt-6 mt-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">Hướng dẫn đấu giá</h2>
                    <p className="text-center text-[#be1e2d] hover:underline cursor-pointer">Hướng dẫn đấu giá</p>
                </div>
            </div>
        </div>
    );
};