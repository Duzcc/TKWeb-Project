import React, { useState, useMemo } from 'react';
import { Star, ChevronDown, ChevronUp, Search, ChevronLeft, ChevronRight, ArrowUpDown, Calendar } from 'lucide-react';
import type { LicensePlate } from '../../../types';
import { PageBanner } from '../../components/PageBanner'; 
import { officialCarPlates, auctionResultsData } from '../../../constants'; 

interface CarAuctionSectionProps {
  data: LicensePlate[];
}

const vietnameseProvinces = [
    "An Giang", "Bà Rịa - Vũng Tàu", "Bắc Giang", "Bắc Kạn", "Bạc Liêu", "Bắc Ninh", 
    "Bến Tre", "Bình Định", "Bình Dương", "Bình Phước", "Bình Thuận", "Cà Mau", 
    "Cao Bằng", "Thành phố Cần Thơ", "Đà Nẵng", "Đắk Lắk", "Đắk Nông", "Điện Biên", 
    "Đồng Nai", "Đồng Tháp", "Gia Lai", "Hà Giang", "Hà Nam", "Thành phố Hà Nội", 
    "Hà Tĩnh", "Hải Dương", "Thành phố Hải Phòng", "Hậu Giang", "Hòa Bình", "Hưng Yên", 
    "Khánh Hòa", "Kiên Giang", "Kon Tum", "Lai Châu", "Lâm Đồng", "Lạng Sơn", 
    "Lào Cai", "Long An", "Nam Định", "Nghệ An", "Ninh Bình", "Ninh Thuận", 
    "Phú Thọ", "Phú Yên", "Quảng Bình", "Quảng Nam", "Quảng Ngãi", "Quảng Ninh", 
    "Quảng Trị", "Sóc Trăng", "Sơn La", "Tây Ninh", "Thái Bình", "Thái Nguyên", 
    "Thanh Hóa", "Thành phố Hồ Chí Minh", "Thừa Thiên Huế", "Tiền Giang", "Trà Vinh", "Tuyên Quang", 
    "Vĩnh Long", "Vĩnh Phúc", "Yên Bái"
];

interface DateInputWithLabelProps {
    label: string;
    value: string;
    onChange: (date: string) => void;
}

const DateInputWithLabel: React.FC<DateInputWithLabelProps> = ({ label, value, onChange }) => {
    const [isFocused, setIsFocused] = useState(false);
    
    const inputType = isFocused || value ? 'date' : 'text'; 
    
    const placeholder = isFocused || value ? '' : label;

    return (
        <div className="relative">
            <input
                type={inputType}
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="w-full border border-gray-300 rounded-lg py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:border-[#be1e2d] bg-white cursor-pointer hover:border-gray-400 transition-colors
                           [color-scheme:light] [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
            />
            {!isFocused && !value && (
                 <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none text-sm">
                    {label}
                 </span>
            )}
            <Calendar size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"/>
        </div>
    );
}

export const CarAuctionSection: React.FC<CarAuctionSectionProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState<'announced' | 'official' | 'results'>('announced'); 
  const [openSections, setOpenSections] = useState({
    type: true,
    year: true,
    avoid: true,
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedYears, setSelectedYears] = useState<string[]>([]); 
  const [selectedAvoids, setSelectedAvoids] = useState<string[]>([]); 
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  const availableTypes = ["Ngũ quý", "Sảnh tiến", "Tứ quý", "Tam hoa", "Thần tài", "Lộc phát", "Ông địa", "Số gánh", "Lặp đôi"];
  const availableYears = ["196x", "197x", "198x", "199x", "200x"];
  const availableAvoids = ["Tránh 4", "Tránh 7", "Tránh 49", "Tránh 53", "Tránh 13"];

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const allProvinces = useMemo(() => {
    return Array.from(new Set([
      ...vietnameseProvinces,
      ...officialCarPlates.map(p => p.province),
      ...auctionResultsData.map(p => p.province),
      ...data.map(p => p.province)
    ])).filter(Boolean).sort();
  }, [data]);

  const handleCheckboxChange = (label: string, isChecked: boolean, setState: React.Dispatch<React.SetStateAction<string[]>>) => {
      setState(prev => 
          isChecked ? [...prev, label] : prev.filter(t => t !== label)
      );
  };

  const FilterCheckbox: React.FC<{ label: string, group: 'type' | 'year' | 'avoid', state: string[] }> = ({ label, group, state }) => {
      const setState = group === 'type' ? setSelectedTypes : (group === 'year' ? setSelectedYears : setSelectedAvoids);
      
      return (
        <label className="flex items-center gap-3 py-1.5 cursor-pointer hover:bg-gray-50 rounded px-1 -mx-1">
          <div className="relative flex items-center">
            <input 
                type="checkbox" 
                checked={state.includes(label)}
                onChange={(e) => handleCheckboxChange(label, e.target.checked, setState)}
                className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-gray-300 shadow-sm checked:border-[#be1e2d] checked:bg-[#be1e2d]" 
            />
            <svg className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100" width="10" height="10" viewBox="0 0 12 12" fill="none">
               <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-gray-600 text-[15px]">{label}</span>
        </label>
      );
  };


  let sourceData: LicensePlate[] = [];
  let displayCount = "0";

  if (activeTab === 'announced') {
      sourceData = data;
      displayCount = "115.256";
  } else if (activeTab === 'official') {
      sourceData = officialCarPlates;
      displayCount = "80.000";
  } else if (activeTab === 'results') {
      sourceData = auctionResultsData;
      displayCount = "99.882"; 
  }
  
  const filteredData = useMemo(() => {
    return sourceData.filter(item => {
        const plateNumber = item.plateNumber.toLowerCase();
        
        // 1. Lọc theo tìm kiếm (biển số)
        if (searchTerm) {
            if (!plateNumber.includes(searchTerm.toLowerCase())) {
                return false;
            }
        }

        // 2. Lọc theo tỉnh/thành phố
        if (selectedProvince && item.province !== selectedProvince) {
            return false;
        }
        
        // 3. Lọc theo Loại biển (checkboxes)
        if (selectedTypes.length > 0 && item.type && !selectedTypes.includes(item.type)) {
            return false;
        }

        // 4. Lọc theo Năm sinh (4 số cuối của biển số)
        if (selectedYears.length > 0) {
            const lastFourDigits = plateNumber.slice(-4).replace('.', ''); 
            if (lastFourDigits.length === 4) {
                const lastTwoDigits = parseInt(lastFourDigits.slice(-2));
                
                const matchesYear = selectedYears.some(yearLabel => {
                    const prefix = yearLabel.match(/\d{3}/)?.[0];
                    if (!prefix) return false;

                    if (yearLabel.includes('200x')) {
                         return lastTwoDigits >= 0 && lastTwoDigits <= 9;
                    } else {
                         const startYear = parseInt(prefix.slice(1) + '0');
                         const endYear = parseInt(prefix.slice(1) + '9');
                         return lastTwoDigits >= startYear && lastTwoDigits <= endYear;
                    }
                });
                if (!matchesYear) return false;
            }
        }
        
        // 5. Lọc theo Tránh số
        if (selectedAvoids.length > 0) {
            const plateDigits = plateNumber.replace(/[^0-9]/g, '');
            const avoids = selectedAvoids.map(a => a.split(' ')[1]);
            
            const includesAvoid = avoids.some(avoid => plateDigits.includes(avoid));
            if (includesAvoid) return false;
        }


        // 6. Lọc theo Khoảng ngày (chỉ áp dụng cho tab 'official' và 'results')
        if ((activeTab === 'official' || activeTab === 'results') && (startDate || endDate)) {
            const auctionTimeString = item.auctionTime?.split(' ')[1]; 
            
            if (auctionTimeString) {
                const [day, month, year] = auctionTimeString.split('/').map(Number);
                const itemTime = new Date(Date.UTC(year, month - 1, day)).getTime();

                if (startDate) {
                    const [sYear, sMonth, sDay] = startDate.split('-').map(Number);
                    const startTime = new Date(Date.UTC(sYear, sMonth - 1, sDay)).getTime();
                    if (itemTime < startTime) return false;
                }
                
                if (endDate) {
                    const [eYear, eMonth, eDay] = endDate.split('-').map(Number);
                    const endTime = new Date(Date.UTC(eYear, eMonth - 1, eDay)).getTime();
                    if (itemTime > endTime) return false;
                }
            } else if (startDate || endDate) {
                return false;
            }
        }
        
        return true;
    });
  }, [sourceData, searchTerm, selectedProvince, selectedTypes, selectedYears, selectedAvoids, startDate, endDate, activeTab]);


  const getTabClass = (tabName: string) => {
    const baseClass = "px-6 py-3 font-bold text-sm rounded-t-lg transition-colors";
    return activeTab === tabName 
      ? `${baseClass} bg-[#be1e2d] text-white` 
      : `${baseClass} text-gray-500 hover:text-[#be1e2d] hover:bg-gray-50`;
  };

  const renderTableHeader = () => {
    if (activeTab === 'results') {
      return (
         <thead className="bg-[#e5e5e5] text-gray-900 font-bold">
          <tr>
            <th className="px-6 py-4 w-16 text-center">STT</th>
            <th className="px-6 py-4">Biển số</th>
            <th className="px-6 py-4">Giá trúng đấu giá</th> 
            <th className="px-6 py-4">Tỉnh, Thành phố</th>
            <th className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-1">
                    Thời gian đấu giá
                    <ArrowUpDown size={14} className="text-gray-500"/>
                </div>
            </th>
            <th className="px-6 py-4">Lựa chọn</th>
          </tr>
        </thead>
      );
    }
    
    // Header cho 'announced' và 'official'
    return (
        <thead className="bg-[#e5e5e5] text-gray-900 font-bold">
          <tr>
            <th className="px-6 py-4 w-16 text-center">STT</th>
            <th className="px-6 py-4">Biển số</th>
            <th className="px-6 py-4">Giá khởi điểm</th>
            <th className="px-6 py-4">Tỉnh, Thành phố</th>
            <th className="px-6 py-4">Loại biển</th>
            {activeTab === 'official' && (
                <th className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                        Thời gian đấu giá
                        <ArrowUpDown size={14} className="text-gray-500"/>
                    </div>
                </th>
            )}
            <th className="px-6 py-4">Lựa chọn</th>
          </tr>
        </thead>
    )
  }

  const renderTableBody = () => {
    // Sử dụng filteredData
    return (
      <tbody className="divide-y divide-gray-100">
        {filteredData.map((item, index) => {
          
          if (activeTab === 'results') {
            const winningPrice = item.startPrice; 
            const auctionTime = item.auctionTime;
            
            return (
              <tr key={item.id} className="hover:bg-red-50 transition-colors group">
                <td className="px-6 py-4 text-center font-medium text-gray-900">{index + 1}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Star size={18} className="text-yellow-400 fill-yellow-400 cursor-pointer opacity-0" />
                    <span className="font-bold border border-gray-200 px-3 py-1.5 rounded shadow-sm transition-colors whitespace-nowrap bg-white text-gray-800 group-hover:border-[#be1e2d]">
                      {item.plateNumber}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 font-bold text-gray-900 whitespace-nowrap">{winningPrice}</td>
                <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.province}</td>
                <td className="px-6 py-4 text-gray-900 font-medium whitespace-nowrap">{auctionTime}</td>
                <td className="px-6 py-4"></td> 
              </tr>
            );
          }
          
          const price = item.startPrice || "";
          
          return (
            <tr key={item.id} className="hover:bg-red-50 transition-colors group">
              <td className="px-6 py-4 text-center font-medium text-gray-900">{index + 1}</td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <Star size={18} className="text-yellow-400 fill-yellow-400 cursor-pointer" />
                  <span 
                    className={`font-bold border px-3 py-1.5 rounded shadow-sm transition-colors whitespace-nowrap
                        ${activeTab === 'official' 
                            ? 'bg-[#eecc48] border-[#eecc48] text-gray-900' 
                            : 'bg-white border-gray-200 text-gray-800 group-hover:border-[#be1e2d]'
                        }
                    `}>
                    {item.plateNumber}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4 font-bold text-gray-900 whitespace-nowrap">{price}</td>
              <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.province}</td>
              <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.type}</td>
              {activeTab === 'official' && (
                 <td className="px-6 py-4 text-gray-900 font-medium whitespace-nowrap">{item.auctionTime}</td>
              )}
              <td className="px-6 py-4">
                <a href="#" className="text-[#be1e2d] font-bold hover:underline decoration-2 underline-offset-2 whitespace-nowrap">Đăng ký đấu giá</a>
              </td>
            </tr>
          );
        })}
      </tbody>
    );
  };


  return (
    <div id="cars" className="bg-white border-b border-gray-100">
      {/* THÊM BANNER */}
      <PageBanner 
        title="Đấu giá biển số xe ô tô" 
        backgroundImage="https://picsum.photos/seed/car_banner/1920/200"
      />
      
      <div className="container mx-auto px-4 py-10"> 
        <h2 className="text-[32px] font-bold text-gray-900 mb-6">Danh sách đấu giá</h2>

        {/* Top Tabs */}
        <div className="flex gap-1 mb-8 border-b border-gray-200">
          <button onClick={() => setActiveTab('announced')} className={getTabClass('announced')}>Danh sách công bố</button>
          <button onClick={() => setActiveTab('official')} className={getTabClass('official')}>Danh sách chính thức</button>
          <button onClick={() => setActiveTab('results')} className={getTabClass('results')}>Kết quả đấu giá</button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar - Filters */}
          <div className="w-full lg:w-1/4 flex-shrink-0 space-y-4">
            <h3 className="font-medium text-gray-500 mb-2">Lọc kết quả</h3>
            
            {/* Search Input */}
            <div className="relative">
              <input 
                type="text" 
                placeholder="Nhập để tìm kiếm biển số xe" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-[#be1e2d] focus:ring-1 focus:ring-[#be1e2d]"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#be1e2d]" size={18} />
            </div>

            {/* Dropdowns */}
            <div className="relative">
              <select className="w-full border border-gray-300 rounded-lg py-2.5 px-4 appearance-none text-gray-500 text-sm focus:outline-none focus:border-[#be1e2d] bg-white cursor-pointer hover:border-gray-400 transition-colors">
                <option>Chọn màu biển</option>
                <option>Biển trắng</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>

            <div className="relative">
              <select 
                className="w-full border border-gray-300 rounded-lg py-2.5 px-4 appearance-none text-gray-500 text-sm focus:outline-none focus:border-[#be1e2d] bg-white cursor-pointer hover:border-gray-400 transition-colors"
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
              >
                <option value="">Chọn tỉnh, thành phố</option>
                {allProvinces.map(p => (
                    <option key={p} value={p}>{p}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
            
            {(activeTab === 'official' || activeTab === 'results') && (
                <>
                    <DateInputWithLabel 
                        label="Từ ngày đấu giá" 
                        value={startDate} 
                        onChange={setStartDate}
                    />
                     <DateInputWithLabel 
                        label="Đến ngày đấu giá" 
                        value={endDate} 
                        onChange={setEndDate}
                    />
                </>
            )}

            {/* Accordion: Loại biển */}
            <div className="bg-red-50/50 rounded-lg border border-red-50 p-1">
              <button 
                onClick={() => toggleSection('type')}
                className="w-full flex items-center justify-between p-3 bg-red-50 rounded-lg text-[#be1e2d] font-bold text-sm hover:bg-red-100 transition-colors"
              >
                Loại biển
                {openSections.type ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {openSections.type && (
                <div className="p-3 bg-white mt-1 rounded-md border border-gray-100 pl-4">
                  {availableTypes.map(type => (
                      <FilterCheckbox key={type} label={type} group="type" state={selectedTypes} /> 
                  ))}
                </div>
              )}
            </div>

            {/* Accordion: Năm sinh */}
            <div className="bg-red-50/50 rounded-lg border border-red-50 p-1">
              <button 
                onClick={() => toggleSection('year')}
                className="w-full flex items-center justify-between p-3 bg-red-50 rounded-lg text-[#be1e2d] font-bold text-sm hover:bg-red-100 transition-colors"
              >
                Năm sinh
                {openSections.year ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {openSections.year && (
                 <div className="p-3 bg-white mt-1 rounded-md border border-gray-100 pl-4">
                  {availableYears.map(year => (
                      <FilterCheckbox key={year} label={year} group="year" state={selectedYears} /> 
                  ))}
                </div>
              )}
            </div>

            {/* Accordion: Tránh số */}
            <div className="bg-red-50/50 rounded-lg border border-red-50 p-1">
              <button 
                onClick={() => toggleSection('avoid')}
                className="w-full flex items-center justify-between p-3 bg-red-50 rounded-lg text-[#be1e2d] font-bold text-sm hover:bg-red-100 transition-colors"
              >
                Tránh số
                {openSections.avoid ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {openSections.avoid && (
                 <div className="p-3 bg-white mt-1 rounded-md border border-gray-100 pl-4">
                  {availableAvoids.map(avoid => (
                      <FilterCheckbox key={avoid} label={avoid} group="avoid" state={selectedAvoids} /> 
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Content - Table */}
          <div className="w-full lg:w-3/4">
            <div className="flex justify-between items-center mb-4">
                <span className="text-gray-500 text-sm">Hiển thị {filteredData.length} / {displayCount} kết quả</span>
            </div>

            <div className="overflow-x-auto rounded-t-lg border border-gray-200">
              <table className="w-full text-sm text-left">
                {renderTableHeader()}
                {renderTableBody()}
              </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4">
               <div className="flex items-center gap-2">
                 <span className="text-[#be1e2d] font-bold text-sm">Xem</span>
                 <div className="relative">
                    <select className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none appearance-none pr-8 bg-white text-[#be1e2d] font-bold cursor-pointer">
                    <option>50</option>
                    <option>20</option>
                    <option>10</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"/>
                 </div>
               </div>
               <div className="flex gap-1.5">
                 <button className="w-9 h-9 flex items-center justify-center rounded bg-gray-100 text-gray-400 hover:bg-gray-200 transition-colors"><ChevronLeft size={18}/></button>
                 <button className="w-9 h-9 flex items-center justify-center rounded bg-[#be1e2d] text-white font-bold text-sm shadow-sm">1</button>
                 <button className="w-9 h-9 flex items-center justify-center rounded bg-white border border-gray-100 hover:bg-gray-50 text-gray-600 font-medium text-sm transition-colors">2</button>
                 <button className="w-9 h-9 flex items-center justify-center rounded bg-white border border-gray-100 hover:bg-gray-50 text-gray-600 font-medium text-sm transition-colors">3</button>
                 <span className="w-9 h-9 flex items-center justify-center text-gray-400 pb-2">...</span>
                 <button className="w-9 h-9 flex items-center justify-center rounded bg-white border border-gray-100 hover:bg-gray-50 text-gray-600 font-medium text-sm transition-colors">2000</button>
                 <button className="w-9 h-9 flex items-center justify-center rounded bg-white border border-gray-100 hover:bg-gray-50 text-gray-600 hover:text-[#be1e2d] transition-colors"><ChevronRight size={18}/></button>
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
export default CarAuctionSection;