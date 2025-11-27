
export interface LicensePlate {
  id: number;
  plateNumber: string;
  startPrice: string;
  province: string;
  type: string;
  isFavorite?: boolean;
}

export interface Asset {
  id: number;
  title: string;
  startPrice: string;
  auctionTime: string;
  registerTime: string;
  image: string;
  timeLeft?: string;
}

export interface NewsItem {
  id: number;
  category: string;
  title: string;
  date: string;
  source?: string;
}
export interface AuctionItem {
  id: number;
  plateNumber: string;
  startPrice: string;
  province: string;
  type: string;
  isFavorite?: boolean;
}
export interface AnnouncementItem {
  id: number;
  title: string;
  date: string;
  source?: string;
}
export interface NewsSectionProps {
  title: string;
  items: NewsItem[];
  color: string;
}

export interface AuctionTableProps {
  title: string;
  items: AuctionItem[];
  id: string;
}

export interface PartnersProps {
  partners: { name: string; logoUrl: string }[];
}

export interface BannerProps {
  imageUrl: string;
  linkUrl: string;
}

export interface HeroProps {
  title: string;
  subtitle: string;
  backgroundImageUrl: string;
}

export interface ServicesProps {
  services: { title: string; description: string; iconUrl: string }[];
}


export interface LicensePlate {
  id: number;
  plateNumber: string;
  startPrice: string;
  province: string;
  type: string;
  isFavorite?: boolean;
  auctionTime?: string;
}

export interface Asset {
  id: number;
  title: string;
  startPrice: string;
  auctionTime: string;
  registerTime: string;
  image: string;
  timeLeft?: string;
}

export interface NewsItem {
  id: number;
  category: string;
  title: string;
  date: string;
  source?: string;
}
