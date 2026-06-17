'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Gavel, Flame, Clock, TrendingUp, Filter, ChevronDown } from 'lucide-react';
import { TransactionCard } from '@/components/TransactionCard';
import { AuctionTimer } from '@/components/AuctionTimer';
import { cn } from '@/lib/utils';

interface Transaction {
  id: string;
  type: string;
  price: string;
  currentBid?: string | null;
  endTime?: string | null;
  status: string;
  createdAt: string;
  item: {
    id: string;
    name: string;
    era: string;
    material: string;
    size: string;
    origin: string;
    description: string;
    images: string[];
    appraisal?: {
      id: string;
      status: string;
      authenticity?: boolean | null;
      valueEstimate?: string | null;
    } | null;
  };
  seller: {
    id: string;
    name: string;
    avatar?: string | null;
  };
  bids?: Array<{
    id: string;
    amount: string;
    user: {
      id: string;
      name: string;
    };
  }>;
}

const SORT_OPTIONS = [
  { value: 'endingSoon', label: '即将结束' },
  { value: 'newest', label: '最新上架' },
  { value: 'priceHigh', label: '价格从高到低' },
  { value: 'priceLow', label: '价格从低到高' },
  { value: 'mostBids', label: '出价最多' },
];

const TIME_FILTERS = [
  { value: 'all', label: '全部' },
  { value: '1h', label: '1小时内' },
  { value: '6h', label: '6小时内' },
  { value: '24h', label: '24小时内' },
  { value: '3d', label: '3天内' },
];

const mockAuctions: Transaction[] = [
  {
    id: '1',
    type: 'AUCTION',
    price: '3000000.00',
    currentBid: '3800000.00',
    endTime: new Date(Date.now() + 3600000 * 2).toISOString(),
    status: 'LISTED',
    createdAt: '2024-01-13T09:15:00Z',
    item: {
      id: '1',
      name: '商代青铜鼎',
      era: '商周秦汉',
      material: '青铜器',
      size: '高45cm 口径38cm',
      origin: '考古发掘',
      description: '商代晚期青铜鼎，器形庄重，铭文清晰，具有重要历史价值。',
      images: [
        'https://images.unsplash.com/photo-1596727147705-61a532a659bd?auto=format&fit=crop&w=800&q=80',
      ],
      appraisal: {
        id: '1',
        status: 'COMPLETED',
        authenticity: true,
        valueEstimate: '2800000.00',
      },
    },
    seller: { id: '3', name: '王国维', avatar: null },
    bids: [
      { id: '1', amount: '3800000.00', user: { id: '4', name: '马未都' } },
      { id: '2', amount: '3600000.00', user: { id: '2', name: '李清照' } },
      { id: '3', amount: '3400000.00', user: { id: '5', name: '陈丹青' } },
      { id: '4', amount: '3200000.00', user: { id: '1', name: '张伯驹' } },
      { id: '5', amount: '3000000.00', user: { id: '6', name: '启功' } },
    ],
  },
  {
    id: '2',
    type: 'AUCTION',
    price: '280000.00',
    currentBid: '420000.00',
    endTime: new Date(Date.now() + 3600000 * 0.5).toISOString(),
    status: 'LISTED',
    createdAt: '2024-01-10T16:30:00Z',
    item: {
      id: '2',
      name: '清代紫檀木家具',
      era: '清',
      material: '家具',
      size: '长120cm 宽60cm 高80cm',
      origin: '拍卖行购入',
      description: '清代中期紫檀木雕花条案，材质珍贵，工艺精湛，包浆浑厚。',
      images: [
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
      ],
      appraisal: {
        id: '2',
        status: 'COMPLETED',
        authenticity: true,
        valueEstimate: '250000.00',
      },
    },
    seller: { id: '2', name: '李清照', avatar: null },
    bids: [
      { id: '6', amount: '420000.00', user: { id: '1', name: '张伯驹' } },
      { id: '7', amount: '390000.00', user: { id: '3', name: '王国维' } },
      { id: '8', amount: '350000.00', user: { id: '4', name: '马未都' } },
      { id: '9', amount: '320000.00', user: { id: '5', name: '陈丹青' } },
      { id: '10', amount: '280000.00', user: { id: '6', name: '启功' } },
    ],
  },
  {
    id: '3',
    type: 'AUCTION',
    price: '500000.00',
    currentBid: '650000.00',
    endTime: new Date(Date.now() + 86400000 * 1).toISOString(),
    status: 'LISTED',
    createdAt: '2024-01-09T14:20:00Z',
    item: {
      id: '3',
      name: '明宣德铜炉',
      era: '明',
      material: '杂项',
      size: '高12cm 口径15cm',
      origin: '家传',
      description: '明代宣德年间铜炉，包浆浑厚，款识清晰，为典型宫廷御用器物。',
      images: [
        'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=800&q=80',
      ],
      appraisal: {
        id: '3',
        status: 'COMPLETED',
        authenticity: true,
        valueEstimate: '450000.00',
      },
    },
    seller: { id: '5', name: '陈丹青', avatar: null },
    bids: [
      { id: '11', amount: '650000.00', user: { id: '2', name: '李清照' } },
      { id: '12', amount: '600000.00', user: { id: '4', name: '马未都' } },
      { id: '13', amount: '550000.00', user: { id: '3', name: '王国维' } },
      { id: '14', amount: '500000.00', user: { id: '1', name: '张伯驹' } },
    ],
  },
  {
    id: '4',
    type: 'AUCTION',
    price: '800000.00',
    currentBid: '950000.00',
    endTime: new Date(Date.now() + 3600000 * 4).toISOString(),
    status: 'LISTED',
    createdAt: '2024-01-12T10:00:00Z',
    item: {
      id: '4',
      name: '元青花梅瓶',
      era: '元',
      material: '瓷器',
      size: '高42cm 口径5cm',
      origin: '海外回流',
      description: '元代青花缠枝牡丹纹梅瓶，发色纯正，画工精湛，为元青花精品。',
      images: [
        'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80',
      ],
      appraisal: {
        id: '4',
        status: 'COMPLETED',
        authenticity: true,
        valueEstimate: '750000.00',
      },
    },
    seller: { id: '4', name: '马未都', avatar: null },
    bids: [
      { id: '15', amount: '950000.00', user: { id: '3', name: '王国维' } },
      { id: '16', amount: '900000.00', user: { id: '1', name: '张伯驹' } },
      { id: '17', amount: '850000.00', user: { id: '5', name: '陈丹青' } },
      { id: '18', amount: '800000.00', user: { id: '2', name: '李清照' } },
    ],
  },
  {
    id: '5',
    type: 'AUCTION',
    price: '1200000.00',
    currentBid: '1450000.00',
    endTime: new Date(Date.now() + 86400000 * 2).toISOString(),
    status: 'LISTED',
    createdAt: '2024-01-11T11:00:00Z',
    item: {
      id: '5',
      name: '清代翡翠扳指',
      era: '清',
      material: '玉器',
      size: '直径3.2cm 高2.5cm',
      origin: '家传',
      description: '清代老坑冰种翡翠扳指，色正种好，通透温润，为皇家御用之物。',
      images: [
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      ],
      appraisal: {
        id: '5',
        status: 'COMPLETED',
        authenticity: true,
        valueEstimate: '1100000.00',
      },
    },
    seller: { id: '1', name: '张伯驹', avatar: null },
    bids: [
      { id: '19', amount: '1450000.00', user: { id: '4', name: '马未都' } },
      { id: '20', amount: '1350000.00', user: { id: '5', name: '陈丹青' } },
      { id: '21', amount: '1250000.00', user: { id: '2', name: '李清照' } },
      { id: '22', amount: '1200000.00', user: { id: '3', name: '王国维' } },
    ],
  },
  {
    id: '6',
    type: 'AUCTION',
    price: '2000000.00',
    currentBid: '2300000.00',
    endTime: new Date(Date.now() + 86400000 * 5).toISOString(),
    status: 'LISTED',
    createdAt: '2024-01-14T09:00:00Z',
    item: {
      id: '6',
      name: '唐代唐三彩马',
      era: '隋唐',
      material: '瓷器',
      size: '高55cm 长60cm',
      origin: '考古发掘',
      description: '唐代唐三彩马俑，造型生动，釉色鲜艳，保存完好，为唐代艺术珍品。',
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80',
      ],
      appraisal: {
        id: '6',
        status: 'COMPLETED',
        authenticity: true,
        valueEstimate: '1800000.00',
      },
    },
    seller: { id: '6', name: '启功', avatar: null },
    bids: [
      { id: '23', amount: '2300000.00', user: { id: '1', name: '张伯驹' } },
      { id: '24', amount: '2150000.00', user: { id: '3', name: '王国维' } },
      { id: '25', amount: '2000000.00', user: { id: '4', name: '马未都' } },
    ],
  },
];

export default function AuctionPage() {
  const [auctions, setAuctions] = useState<Transaction[]>(mockAuctions);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState('endingSoon');
  const [timeFilter, setTimeFilter] = useState('all');
  const [showSort, setShowSort] = useState(false);

  const fetchAuctions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        type: 'AUCTION',
        status: 'LISTED',
      });

      const response = await fetch(`/api/transactions?${params}`);
      if (response.ok) {
        const data = await response.json();
        setAuctions(data.transactions);
      } else {
        setAuctions(mockAuctions);
      }
    } catch (error) {
      console.error('Failed to fetch auctions:', error);
      setAuctions(mockAuctions);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuctions();
  }, []);

  const filterAndSortAuctions = () => {
    let filtered = [...auctions];

    if (timeFilter !== 'all') {
      const now = Date.now();
      const filterMap: Record<string, number> = {
        '1h': 3600000,
        '6h': 3600000 * 6,
        '24h': 86400000,
        '3d': 86400000 * 3,
      };
      const limit = filterMap[timeFilter];
      if (limit) {
        filtered = filtered.filter(
          (a) => a.endTime && new Date(a.endTime).getTime() - now < limit
        );
      }
    }

    const now = Date.now();
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'endingSoon':
          return (
            (new Date(a.endTime || '').getTime() - now) -
            (new Date(b.endTime || '').getTime() - now)
          );
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'priceHigh':
          return parseFloat(b.currentBid || b.price) - parseFloat(a.currentBid || a.price);
        case 'priceLow':
          return parseFloat(a.currentBid || a.price) - parseFloat(b.currentBid || b.price);
        case 'mostBids':
          return (b.bids?.length || 0) - (a.bids?.length || 0);
        default:
          return 0;
      }
    });

    return filtered;
  };

  const sortedAuctions = filterAndSortAuctions();

  const hotAuction = sortedAuctions.find(
    (a) => a.bids && a.bids.length >= 5
  ) || sortedAuctions[0];

  const endingSoon = sortedAuctions.filter(
    (a) => a.endTime && new Date(a.endTime).getTime() - Date.now() < 3600000
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-cinnabar-500/10 border border-cinnabar-500/30 rounded-full mb-6">
              <Gavel className="w-6 h-6 text-cinnabar-400" />
              <span className="text-cinnabar-400 font-medium">拍卖专场</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-cream-100 mb-4">
              珍品拍卖
            </h1>
            <p className="text-ink-400 text-lg max-w-2xl mx-auto">
              传世珍品，竞价角逐。每一件藏品都经过严格鉴定，公平透明的拍卖机制让您收获心仪之宝。
            </p>
          </div>

          {hotAuction && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Flame className="w-6 h-6 text-cinnabar-400" />
                <h2 className="text-2xl font-serif font-bold text-cream-100">今日热门</h2>
                <span className="px-3 py-1 bg-cinnabar-500 text-white text-xs font-bold rounded-full animate-pulse">
                  HOT
                </span>
              </div>
              <div className="grid lg:grid-cols-2 gap-8 p-8 bg-gradient-to-r from-cinnabar-500/10 to-ink-800/50 border border-cinnabar-500/30 rounded-3xl">
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <img
                    src={hotAuction.item.images[0]}
                    alt={hotAuction.item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-serif font-bold text-cream-100 mb-2">
                      {hotAuction.item.name}
                    </h3>
                    <p className="text-ink-300">{hotAuction.item.era} · {hotAuction.item.material}</p>
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <AuctionTimer endTime={hotAuction.endTime!} />
                  <div className="mt-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-ink-400">起拍价</span>
                      <span className="text-cream-200 text-lg">{hotAuction.price}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink-400">当前出价</span>
                      <span className="text-3xl font-serif font-bold text-gold-400">
                        {hotAuction.currentBid || hotAuction.price}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink-400">出价次数</span>
                      <span className="text-cream-200">{hotAuction.bids?.length || 0} 次</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink-400">卖家</span>
                      <span className="text-cream-200">{hotAuction.seller.name}</span>
                    </div>
                  </div>
                  <Link
                    href={`/market/${hotAuction.id}`}
                    className="mt-8 flex items-center justify-center gap-3 px-8 py-4 bg-gold-gradient text-ink-900 font-bold text-lg rounded-xl hover:shadow-gold transition-all"
                  >
                    <Gavel className="w-5 h-5" />
                    立即出价
                  </Link>
                </div>
              </div>
            </div>
          )}

          {endingSoon.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-6 h-6 text-cinnabar-400" />
                <h2 className="text-2xl font-serif font-bold text-cream-100">即将结束</h2>
                <span className="px-3 py-1 bg-cinnabar-500/20 text-cinnabar-400 text-sm font-medium rounded-full">
                  {endingSoon.length} 件
                </span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {endingSoon.slice(0, 3).map((auction) => (
                  <div
                    key={auction.id}
                    className="relative bg-ink-800/50 rounded-2xl overflow-hidden border border-cinnabar-500/30"
                  >
                    <div className="absolute top-3 right-3 z-10">
                      <span className="px-3 py-1.5 bg-cinnabar-500 text-white text-xs font-bold rounded-lg animate-pulse">
                        即将截拍
                      </span>
                    </div>
                    <TransactionCard transaction={auction} />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {TIME_FILTERS.map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setTimeFilter(filter.value)}
                  className={cn(
                    'px-4 py-2 rounded-lg border transition-all whitespace-nowrap',
                    timeFilter === filter.value
                      ? 'bg-gold-500/20 border-gold-500/50 text-gold-400'
                      : 'bg-ink-800 border-ink-600 text-ink-300 hover:border-gold-500/30'
                  )}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="relative">
              <button
                onClick={() => setShowSort(!showSort)}
                className="flex items-center gap-2 px-4 py-2 bg-ink-800 border border-ink-600 rounded-lg text-ink-300 hover:border-gold-500/30 transition-all"
              >
                <Filter className="w-4 h-4" />
                <span>{SORT_OPTIONS.find((o) => o.value === sortBy)?.label}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {showSort && (
                <div className="absolute right-0 mt-2 w-48 bg-ink-800 border border-ink-600 rounded-xl shadow-xl z-20 overflow-hidden">
                  {SORT_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSortBy(option.value);
                        setShowSort(false);
                      }}
                      className={cn(
                        'w-full px-4 py-3 text-left transition-colors',
                        sortBy === option.value
                          ? 'bg-gold-500/20 text-gold-400'
                          : 'text-ink-300 hover:bg-ink-700'
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <p className="text-ink-400">
              共 <span className="text-gold-400 font-medium">{sortedAuctions.length}</span> 件拍品
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="bg-ink-800/50 rounded-2xl overflow-hidden border border-gold-500/10 animate-pulse"
                >
                  <div className="aspect-[4/3] bg-ink-700" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-ink-700 rounded w-3/4" />
                    <div className="h-4 bg-ink-700 rounded w-1/2" />
                    <div className="h-4 bg-ink-700 rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : sortedAuctions.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sortedAuctions.map((auction, index) => (
                <div
                  key={auction.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <TransactionCard transaction={auction} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-ink-800 flex items-center justify-center">
                <Gavel className="w-10 h-10 text-ink-500" />
              </div>
              <h3 className="text-xl font-serif text-cream-300 mb-2">暂无符合条件的拍品</h3>
              <p className="text-ink-400 mb-6">尝试调整筛选条件</p>
              <button
                onClick={() => {
                  setTimeFilter('all');
                  setSortBy('endingSoon');
                }}
                className="px-6 py-2.5 bg-gold-500/20 text-gold-400 rounded-lg hover:bg-gold-500/30 transition-colors"
              >
                重置筛选
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
