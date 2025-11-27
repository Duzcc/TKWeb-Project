import React, { useState, useMemo, useCallback } from 'react';
import { Star, ChevronDown, ChevronUp, Search, ChevronLeft, ChevronRight, ArrowUpDown, Calendar } from 'lucide-react';
import type { LicensePlate } from '../../../types'; 
import { motorbikePlates, officialMotorbikePlates, motorbikeAuctionResults } from '../../../constants'; 
import { PageBanner } from '../../components/PageBanner';

type AuctionItem = LicensePlate;

interface AuctionTableProps {
  title: string;
  data: AuctionItem[]; 
  id: string;
}

const specialProvinces = ["Thành phố Hà Nội", "Thành phố Hồ Chí Minh", "Thành phố Hải Phòng", "Đà Nẵng", "Thành phố Cần Thơ"];
const allProvinces = [
    "An Giang", "Bà Rịa - Vũng Tàu", "Bắc Giang", "Bắc Kạn", "Bạc Liêu", "Bắc Ninh", 
    "Bến Tre", "Bình Định", "Bình Dương", "Bình Phước", "Bình Thuận", "Cà Mau", 
    "Cao Bằng", "Đắk Lắk", "Đắk Nông", "Điện Biên", 
    "Đồng Nai", "Đồng Tháp", "Gia Lai", "Hà Giang", "Hà Nam", 
    "Hà Tĩnh", "Hải Dương", "Hậu Giang", "Hòa Bình", "Hưng Yên", 
    "Khánh Hòa", "Kiên Giang", "Kon Tum", "Lai Châu", "Lâm Đồng", "Lạng Sơn", 
    "Lào Cai", "Long An", "Nam Định", "Nghệ An", "Ninh Bình", "Ninh Thuận", 
    "Phú Thọ", "Phú Yên", "Quảng Bình", "Quảng Nam", "Quảng Ngãi", "Quảng Ninh", 
    "Quảng Trị", "Sóc Trăng", "Sơn La", "Tây Ninh", "Thái Bình", "Thái Nguyên", 
    "Thanh Hóa", "Thừa Thiên Huế", "Tiền Giang", "Trà Vinh", "Tuyên Quang", 
    "Vĩnh Long", "Vĩnh Phúc", "Yên Bái"
].filter(p => !specialProvinces.includes(p)).sort();

const vietnameseProvinces = ["", ...specialProvinces, ...allProvinces];
const plateTypes = ["Ngũ quý", "Sảnh tiến", "Tứ quý", "Tam hoa", "Thần tài", "Lộc phát", "Ông địa", "Số gánh", "Lặp đôi"];
const avoidNumbers = ["Tránh 4", "Tránh 7", "Tránh 49", "Tránh 53", "Tránh 13"];
const birthYears = ["Năm sinh 196x", "Năm sinh 197x", "Năm sinh 198x", "Năm sinh 199x", "Năm sinh 200x"];

const getPlateAuctionTime = (item: LicensePlate) => item.auctionTime || "";
const getLastFiveDigits = (plateNumber: string): string => {
    const digits = plateNumber.replace(/[^0-9]/g, '');
    return digits.slice(-5);
};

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

export const AuctionTable: React.FC<AuctionTableProps> = ({ title, data, id }) => {
  const [activeTab, setActiveTab] = useState<'announced' | 'official' | 'results'>('results');
  const [openSections, setOpenSections] = useState({
    type: true,
    year: true,
    avoid: true,
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedAvoids, setSelectedAvoids] = useState<string[]>([]);
  const [selectedYears, setSelectedYears] = useState<string[]>([]);
  const [startDate, setStartDate] = useState<string>(''); 
  const [endDate, setEndDate] = useState<string>(''); 

  const [sortConfig, setSortConfig] = useState<{ key: 'auctionTime'; direction: 'ascending' | 'descending' } | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(50);
  
  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };
  
  const handleTypeChange = (label: string, isChecked: boolean) => {
    setSelectedTypes(prev => 
      isChecked ? [...prev, label] : prev.filter(t => t !== label)
    );
    setCurrentPage(1);
  };

  const handleAvoidChange = (label: string, isChecked: boolean) => {
    setSelectedAvoids(prev => 
      isChecked ? [...prev, label] : prev.filter(t => t !== label)
    );
    setCurrentPage(1);
  };
  
  const handleYearChange = (label: string, isChecked: boolean) => {
    setSelectedYears(prev => 
      isChecked ? [...prev, label] : prev.filter(y => y !== label)
    );
    setCurrentPage(1);
  };

  const requestSort = (key: 'auctionTime') => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };
  
  const handleTabChange = (tabName: typeof activeTab) => {
      setActiveTab(tabName);
      setSearchTerm('');
      setSelectedProvince('');
      setSelectedTypes([]);
      setSelectedAvoids([]);
      setSelectedYears([]);
      setStartDate('');
      setEndDate('');
      setCurrentPage(1);
      setSortConfig(null);
  }

  const FilterCheckbox = ({ label, onChange, checked }: { label: string, onChange: (isChecked: boolean) => void, checked: boolean }) => (
    <label className="flex items-center gap-3 py-1.5 cursor-pointer hover:bg-gray-50 rounded px-1 -mx-1">
      <div className="relative flex items-center">
        <input 
          type="checkbox" 
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-gray-300 shadow-sm checked:border-[#be1e2d] checked:bg-[#be1e2d]" 
        />
        <svg className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100" width="10" height="10" viewBox="0 0 12 12" fill="none">
           <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <span className="text-gray-600 text-[15px]">{label}</span>
    </label>
  );

  let sourceData: LicensePlate[] = [];
  if (activeTab === 'announced') {
      sourceData = motorbikePlates; 
  } else if (activeTab === 'official') {
      sourceData = officialMotorbikePlates; 
  } else if (activeTab === 'results') {
      sourceData = motorbikeAuctionResults; 
  }

  const filteredAndSortedData = useMemo(() => {
    let temp = sourceData;

    // 1. Lọc theo tìm kiếm Biển số
    if (searchTerm) {
      const lowerSearchTerm = searchTerm.toLowerCase();
      temp = temp.filter(item => 
        item.plateNumber.toLowerCase().includes(lowerSearchTerm)
      );
    }

    // 2. Lọc theo Tỉnh, Thành phố
    if (selectedProvince) {
      temp = temp.filter(item => item.province === selectedProvince);
    }
    
    // 3. Lọc theo Loại biển
    if (selectedTypes.length > 0) {
        temp = temp.filter(item => selectedTypes.includes(item.type));
    }

    // 4. Lọc theo Tránh số
    if (selectedAvoids.length > 0) {
        temp = temp.filter(item => {
            const plate = item.plateNumber;
            if (selectedAvoids.includes("Tránh 4") && plate.includes('4')) return false;
            if (selectedAvoids.includes("Tránh 7") && plate.includes('7')) return false;
            if (selectedAvoids.includes("Tránh 49") && plate.includes('49')) return false;
            if (selectedAvoids.includes("Tránh 53") && plate.includes('53')) return false;
            if (selectedAvoids.includes("Tránh 13") && plate.includes('13')) return false;
            return true;
        });
    }

    // 5. Lọc theo Năm sinh
    if (selectedYears.length > 0) {
        temp = temp.filter(item => {
            const fiveDigits = getLastFiveDigits(item.plateNumber);
            if (fiveDigits.length < 5) return false;

            const lastTwoDigits = parseInt(fiveDigits.slice(-2));

            return selectedYears.some(yearLabel => {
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
        });
    }

    // 6. Lọc theo Ngày tháng (Chỉ áp dụng cho 'official' và 'results')
    if ((activeTab === 'official' || activeTab === 'results') && (startDate || endDate)) {
        const parseDate = (dateString: string) => {
            if (!dateString) return null;
            const parts = dateString.split('-');
            return new Date(Date.UTC(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2])));
        };

        const start = parseDate(startDate);
        const end = parseDate(endDate);

        temp = temp.filter(item => {
            const auctionTimeString = getPlateAuctionTime(item).split(' ')[0]; // Lấy phần ngày (YYYY-MM-DD)
            if (!auctionTimeString) return false; 

            const parts = auctionTimeString.split('-');
            const auctionDate = new Date(Date.UTC(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2])));

            if (start && auctionDate < start) return false;
            if (end && auctionDate > end) return false;
            return true;
        });
    }

    // 7. Sắp xếp
    if (sortConfig !== null) {
      temp.sort((a, b) => {
        const dateA = new Date(getPlateAuctionTime(a));
        const dateB = new Date(getPlateAuctionTime(b));

        if (dateA < dateB) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (dateA > dateB) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }

    return temp;
  }, [activeTab, sourceData, searchTerm, selectedProvince, selectedTypes, selectedAvoids, selectedYears, startDate, endDate, sortConfig]);
  
  
  // Logic Phân trang
  const totalItems = filteredAndSortedData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * itemsPerPage;
    const lastPageIndex = firstPageIndex + itemsPerPage;
    return filteredAndSortedData.slice(firstPageIndex, lastPageIndex);
  }, [filteredAndSortedData, currentPage, itemsPerPage]);

  const resultCount = totalItems.toLocaleString('en-US'); 
  
  const getTabClass = (tabName: string) => {
    const baseClass = "px-6 py-3 font-bold text-sm rounded-t-lg transition-colors";
    return activeTab === tabName 
      ? `${baseClass} bg-[#be1e2d] text-white` 
      : `${baseClass} text-gray-500 hover:text-[#be1e2d] hover:bg-gray-50`;
  };
  
  const getSortIcon = (key: 'auctionTime') => {
    if (sortConfig?.key !== key) return <ArrowUpDown size={14} className="text-gray-500"/>;
    return sortConfig.direction === 'ascending' 
        ? <ChevronUp size={14} className="text-[#be1e2d]"/> 
        : <ChevronDown size={14} className="text-[#be1e2d]"/>;
  }

  const renderTableHeader = () => {
    if (activeTab === 'results') {
      return (
         <thead className="bg-[#e5e5e5] text-gray-900 font-bold">
          <tr>
            <th className="px-6 py-4 w-16 text-center">STT</th>
            <th className="px-6 py-4">Biển số</th>
            <th className="px-6 py-4">Giá trúng đấu giá</th> 
            <th className="px-6 py-4">Tỉnh, Thành phố</th>
            <th 
                className="px-6 py-4 whitespace-nowrap cursor-pointer hover:bg-gray-300 transition-colors"
                onClick={() => requestSort('auctionTime')} 
            >
                <div className="flex items-center gap-1">
                    Thời gian đấu giá
                    {getSortIcon('auctionTime')}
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
                 <th 
                    className="px-6 py-4 whitespace-nowrap cursor-pointer hover:bg-gray-300 transition-colors"
                    onClick={() => requestSort('auctionTime')} 
                 >
                    <div className="flex items-center gap-1">
                        Thời gian đấu giá
                        {getSortIcon('auctionTime')}
                    </div>
                 </th>
            )}
            <th className="px-6 py-4">Lựa chọn</th>
          </tr>
        </thead>
    )
  }

  const renderTableBody = () => {
    if (currentTableData.length === 0) {
        return (
            <tbody>
                <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                        Không tìm thấy biển số nào phù hợp với điều kiện tìm kiếm/lọc.
                    </td>
                </tr>
            </tbody>
        );
    }

    return (
      <tbody className="divide-y divide-gray-100">
        {currentTableData.map((item, index) => {
          const stt = (currentPage - 1) * itemsPerPage + index + 1;
          
          if (activeTab === 'results') {
            const winningPrice = item.startPrice; 
            const auctionTime = getPlateAuctionTime(item);
            
            return (
              <tr key={item.id} className="hover:bg-red-50 transition-colors group">
                <td className="px-6 py-4 text-center font-medium text-gray-900">{stt}</td>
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
          
          const plateBgClass = activeTab === 'official' ? 'bg-[#ffc107] border-[#ffc107] text-gray-900' : 'bg-white border-gray-300 text-gray-800 group-hover:border-[#be1e2d]';
          const auctionTime = getPlateAuctionTime(item);

          return (
            <tr key={item.id} className="hover:bg-red-50 transition-colors group">
              <td className="px-6 py-4 text-center font-medium text-gray-900">{stt}</td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <Star size={18} className="text-yellow-400 fill-yellow-400 cursor-pointer" />
                  <span className={`font-bold border px-3 py-1.5 rounded shadow-sm transition-colors whitespace-nowrap ${plateBgClass}`}>
                    {item.plateNumber}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4 font-bold text-gray-900 whitespace-nowrap">{item.startPrice}</td>
              <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.province}</td>
              <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{item.type}</td>
              {activeTab === 'official' && (
                 <td className="px-6 py-4 text-gray-900 font-medium whitespace-nowrap">{auctionTime}</td>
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
  
  // Xử lý Phân trang
  const getPaginationItems = () => {
    const maxVisible = 5; 
    const items = [];
    const startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    const endPage = Math.min(totalPages, startPage + maxVisible - 1);

    for (let i = startPage; i <= endPage; i++) {
        items.push(
            <button 
                key={i} 
                onClick={() => setCurrentPage(i)}
                className={`w-9 h-9 flex items-center justify-center rounded font-medium text-sm transition-colors ${
                    i === currentPage ? 'bg-[#be1e2d] text-white shadow-sm' : 'bg-white border border-gray-100 hover:bg-gray-50 text-gray-600'
                }`}
            >
                {i}
            </button>
        );
    }
    
    if (endPage < totalPages) {
        items.push(<span key="dots" className="w-9 h-9 flex items-center justify-center text-gray-400 pb-2">...</span>);
        if(endPage < totalPages - 1) { 
             items.push(
                <button 
                    key={totalPages} 
                    onClick={() => setCurrentPage(totalPages)}
                    className={`w-9 h-9 flex items-center justify-center rounded font-medium text-sm transition-colors ${
                        totalPages === currentPage ? 'bg-[#be1e2d] text-white shadow-sm' : 'bg-white border border-gray-100 hover:bg-gray-50 text-gray-600'
                    }`}
                >
                    {totalPages}
                </button>
            );
        }
    }

    return items;
  }

  return (
    <div id={id} className="py-10 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-[32px] font-bold text-gray-900 mb-6">{title}</h2>
    
        {/* Top Tabs */}
        <div className="flex gap-1 mb-8 border-b border-gray-200">
          <button onClick={() => handleTabChange('announced')} className={getTabClass('announced')}>Danh sách công bố</button>
          <button onClick={() => handleTabChange('official')} className={getTabClass('official')}>Danh sách chính thức</button>
          <button onClick={() => handleTabChange('results')} className={getTabClass('results')}>Kết quả đấu giá</button>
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
                onChange={(e) => {setSearchTerm(e.target.value); setCurrentPage(1);}}
                className="w-full border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-[#be1e2d] focus:ring-1 focus:ring-[#be1e2d]"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#be1e2d]" size={18} />
            </div>

            {/* Dropdowns - Tỉnh thành */}
            <div className="relative">
              <select 
                value={selectedProvince}
                onChange={(e) => {setSelectedProvince(e.target.value); setCurrentPage(1);}}
                className="w-full border border-gray-300 rounded-lg py-2.5 px-4 appearance-none text-gray-500 text-sm focus:outline-none focus:border-[#be1e2d] bg-white cursor-pointer hover:border-gray-400 transition-colors"
              >
                <option value="">Chọn tỉnh, thành phố</option>
                {vietnameseProvinces.filter(p => p).map(province => (
                    <option key={province} value={province}>{province}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
            
            {(activeTab === 'official' || activeTab === 'results') && (
                <>
                    <DateInputWithLabel 
                        label="Từ ngày đấu giá" 
                        value={startDate} 
                        onChange={(date) => {setStartDate(date); setCurrentPage(1);}}
                    />
                     <DateInputWithLabel 
                        label="Đến ngày đấu giá" 
                        value={endDate} 
                        onChange={(date) => {setEndDate(date); setCurrentPage(1);}}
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
                  {plateTypes.map(type => (
                      <FilterCheckbox 
                          key={type} 
                          label={type} 
                          checked={selectedTypes.includes(type)}
                          onChange={(isChecked) => handleTypeChange(type, isChecked)}
                      />
                  ))}
                </div>
              )}
            </div>

            {/* Accordion: Năm sinh (Đã gắn Logic) */}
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
                  {birthYears.map(year => (
                      <FilterCheckbox 
                          key={year} 
                          label={year} 
                          checked={selectedYears.includes(year)}
                          onChange={(isChecked) => handleYearChange(year, isChecked)}
                      />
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
                  {avoidNumbers.map(avoid => (
                      <FilterCheckbox 
                          key={avoid} 
                          label={avoid} 
                          checked={selectedAvoids.includes(avoid)}
                          onChange={(isChecked) => handleAvoidChange(avoid, isChecked)}
                      />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Content - Table */}
          <div className="w-full lg:w-3/4">
            <div className="flex justify-between items-center mb-4">
                <span className="text-gray-500 text-sm">Hiển thị **{resultCount}** kết quả</span>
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
                    <select 
                        value={itemsPerPage}
                        onChange={(e) => {setItemsPerPage(Number(e.target.value)); setCurrentPage(1);}}
                        className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none appearance-none pr-8 bg-white text-[#be1e2d] font-bold cursor-pointer"
                    >
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"/>
                 </div>
               </div>
               
               {/* Pagination Controls */}
               <div className="flex gap-1.5">
                 <button 
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="w-9 h-9 flex items-center justify-center rounded bg-gray-100 text-gray-400 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ChevronLeft size={18}/>
                </button>
                 
                {totalItems > 0 && getPaginationItems()}

                 <button 
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages || totalPages === 0}
                    className="w-9 h-9 flex items-center justify-center rounded bg-white border border-gray-100 hover:bg-gray-50 text-gray-600 hover:text-[#be1e2d] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ChevronRight size={18}/>
                </button>
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
export default AuctionTable;