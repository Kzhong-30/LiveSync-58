'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Filter, SlidersHorizontal, X, Gem, Gavel, Tag, ChevronDown, TrendingUp, Clock } from 'lucide-react';
import { TransactionCard } from '@/components/TransactionCard';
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

interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

const ERA_OPTIONS = [
  '商周秦汉',
  '魏晋南北朝',
  '隋唐',
  '宋辽金',
  '元',
  '明',
  '清',
  '民国',
  '近现代',
  '其他',
];

const MATERIAL_OPTIONS = [
  '瓷器',
  '玉器',
  '青铜器',
  '书画',
  '钱币',
  '家具',
  '杂项',
];

const TYPE_OPTIONS = [
  { value: '', label: '全部' },
  { value: 'FIXED', label: '一口价' },
  { value: 'AUCTION', label: '拍卖' },
];

const SORT_OPTIONS = [
  { value: 'createdAt', label: '最新上架' },
  { value: 'price', label: '价格排序' },
  { value: 'currentBid', label: '出价次数' },
];

const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'FIXED',
    price: '680000.00',
    status: 'LISTED',
    createdAt: '2024-01-15T10:30:00Z',
    item: {
      id: '1',
      name: '清代青花瓷瓶',
      era: '清',
      material: '瓷器',
      size: '高35cm 口径12cm',
      origin: '家传',
      description: '清代乾隆年间官窑青花瓷瓶，釉色温润，绘有缠枝莲纹，保存完好。',
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80',
      ],
      appraisal: {
        id: '1',
        status: 'COMPLETED',
        authenticity: true,
        valueEstimate: '500000.00',
      },
    },
    seller: { id: '1', name: '张伯驹', avatar: null },
    bids: [],
  },
  {
    id: '2',
    type: 'AUCTION',
    price: '3000000.00',
    currentBid: '3200000.00',
    endTime: new Date(Date.now() + 86400000 * 3).toISOString(),
    status: 'LISTED',
    createdAt: '2024-01-13T09:15:00Z',
    item: {
      id: '2',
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
        id: '2',
        status: 'COMPLETED',
        authenticity: true,
        valueEstimate: '2800000.00',
      },
    },
    seller: { id: '3', name: '王国维', avatar: null },
    bids: [
      { id: '1', amount: '3200000.00', user: { id: '4', name: '马未都' } },
      { id: '2', amount: '3100000.00', user: { id: '2', name: '李清照' } },
      { id: '3', amount: '3000000.00', user: { id: '5', name: '陈丹青' } },
    ],
  },
  {
    id: '3',
    type: 'FIXED',
    price: '15000000.00',
    status: 'LISTED',
    createdAt: '2024-01-11T11:45:00Z',
    item: {
      id: '3',
      name: '宋代汝窑天青釉洗',
      era: '宋辽金',
      material: '瓷器',
      size: '直径13cm 高4cm',
      origin: '海外回流',
      description: '宋代汝窑珍品，天青色釉，开片细腻，包浆自然。',
      images: [
        'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=800&q=80',
      ],
      appraisal: {
        id: '3',
        status: 'COMPLETED',
        authenticity: true,
        valueEstimate: '12000000.00',
      },
    },
    seller: { id: '4', name: '马未都', avatar: null },
    bids: [],
  },
  {
    id: '4',
    type: 'AUCTION',
    price: '280000.00',
    currentBid: '350000.00',
    endTime: new Date(Date.now() + 3600000 * 5).toISOString(),
    status: 'LISTED',
    createdAt: '2024-01-10T16:30:00Z',
    item: {
      id: '4',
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
        id: '4',
        status: 'COMPLETED',
        authenticity: true,
        valueEstimate: '250000.00',
      },
    },
    seller: { id: '2', name: '李清照', avatar: null },
    bids: [
      { id: '4', amount: '350000.00', user: { id: '1', name: '张伯驹' } },
      { id: '5', amount: '320000.00', user: { id: '3', name: '王国维' } },
    ],
  },
  {
    id: '5',
    type: 'AUCTION',
    price: '500000.00',
    currentBid: '520000.00',
    endTime: new Date(Date.now() + 86400000 * 1).toISOString(),
    status: 'LISTED',
    createdAt: '2024-01-09T14:20:00Z',
    item: {
      id: '5',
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
        id: '5',
        status: 'COMPLETED',
        authenticity: true,
        valueEstimate: '450000.00',
      },
    },
    seller: { id: '5', name: '陈丹青', avatar: null },
    bids: [
      { id: '6', amount: '520000.00', user: { id: '2', name: '李清照' } },
    ],
  },
  {
    id: '6',
    type: 'FIXED',
    price: '1280000.00',
    status: 'LISTED',
    createdAt: '2024-01-08T10:00:00Z',
    item: {
      id: '6',
      name: '和田白玉观音像',
      era: '清',
      material: '玉器',
      size: '高25cm 宽10cm',
      origin: '海外回流',
      description: '清代新疆和田白玉籽料雕刻观音像，玉质温润，雕工精细。',
      images: [
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      ],
      appraisal: {
        id: '6',
        status: 'COMPLETED',
        authenticity: true,
        valueEstimate: '1100000.00',
      },
    },
    seller: { id: '1', name: '张伯驹', avatar: null },
    bids: [],
  },
];

export default function MarketPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'fixed' | 'auction'>('all');
  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 12,
    total: mockTransactions.length,
    pages: 1,
  });

  const [search, setSearch] = useState('');
  const [selectedEra, setSelectedEra] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showFilters, setShowFilters] = useState(false);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        search,
        era: selectedEra,
        material: selectedMaterial,
        type: selectedType,
        sortBy,
        sortOrder,
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
      });

      const response = await fetch(`/api/transactions?${params}`);
      if (response.ok) {
        const data = await response.json();
        setTransactions(data.transactions);
        setPagination(data.pagination);
      } else {
        setTransactions(mockTransactions);
      }
    } catch (error) {
      console.error('Failed to fetch transactions:', error);
      setTransactions(mockTransactions);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, [search, selectedEra, selectedMaterial, selectedType, sortBy, sortOrder, activeTab]);

  useEffect(() => {
    fetchTransactions();
  }, [search, selectedEra, selectedMaterial, selectedType, sortBy, sortOrder, pagination.page, activeTab]);

  const handleReset = () => {
    setSearch('');
    setSelectedEra('');
    setSelectedMaterial('');
    setSelectedType('');
    setSortBy('createdAt');
    setSortOrder('desc');
    setShowFilters(false);
    setActiveTab('all');
  };

  const hasActiveFilters = search || selectedEra || selectedMaterial || selectedType || activeTab !== 'all';

  const filteredTransactions = transactions.filter((t) => {
    if (activeTab === 'fixed') return t.type === 'FIXED';
    if (activeTab === 'auction') return t.type === 'AUCTION';
    return true;
  });

  const stats = {
    total: transactions.length,
    fixed: transactions.filter((t) => t.type === 'FIXED').length,
    auction: transactions.filter((t) => t.type === 'AUCTION').length,
    endingSoon: transactions.filter(
      (t) =>
        t.type === 'AUCTION' &&
        t.endTime &&
        new Date(t.endTime).getTime() - Date.now() < 86400000
    ).length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gold-500/10 border border-gold-500/30 rounded-full mb-6">
              <Gem className="w-6 h-6 text-gold-400" />
              <span className="text-gold-400 font-medium">交易市场</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-cream-100 mb-4">
              探寻稀世珍宝
            </h1>
            <p className="text-ink-400 text-lg max-w-2xl mx-auto">
              汇聚民间珍藏，传承华夏文明。每一件藏品都经过专业鉴定，确保品质可靠。
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="p-5 bg-ink-800/50 border border-gold-500/10 rounded-2xl text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gold-500/20 flex items-center justify-center">
                <Gem className="w-6 h-6 text-gold-400" />
              </div>
              <p className="text-3xl font-serif font-bold text-cream-100">{stats.total}</p>
              <p className="text-ink-400 text-sm">在售商品</p>
            </div>
            <div className="p-5 bg-ink-800/50 border border-gold-500/10 rounded-2xl text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-500/20 flex items-center justify-center">
                <Tag className="w-6 h-6 text-green-400" />
              </div>
              <p className="text-3xl font-serif font-bold text-cream-100">{stats.fixed}</p>
              <p className="text-ink-400 text-sm">一口价</p>
            </div>
            <div className="p-5 bg-ink-800/50 border border-gold-500/10 rounded-2xl text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-cinnabar-500/20 flex items-center justify-center">
                <Gavel className="w-6 h-6 text-cinnabar-400" />
              </div>
              <p className="text-3xl font-serif font-bold text-cream-100">{stats.auction}</p>
              <p className="text-ink-400 text-sm">拍卖中</p>
            </div>
            <div className="p-5 bg-ink-800/50 border border-gold-500/10 rounded-2xl text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-purple-500/20 flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-400" />
              </div>
              <p className="text-3xl font-serif font-bold text-cream-100">{stats.endingSoon}</p>
              <p className="text-ink-400 text-sm">即将结束</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex-1 min-w-[300px] max-w-xl relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="搜索藏品名称、描述..."
                className="w-full pl-12 pr-4 py-3.5 bg-ink-800 border border-ink-600 rounded-xl text-cream-200 placeholder-ink-400 focus:outline-none focus:border-gold-500/50 transition-colors"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-ink-700 rounded-full transition-colors"
                >
                  <X className="w-4 h-4 text-ink-400" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  'flex items-center gap-2 px-4 py-3.5 rounded-xl border transition-all',
                  showFilters || hasActiveFilters
                    ? 'bg-gold-500/20 border-gold-500/50 text-gold-400'
                    : 'bg-ink-800 border-ink-600 text-ink-300 hover:border-gold-500/30'
                )}
              >
                <SlidersHorizontal className="w-5 h-5" />
                <span>筛选</span>
                {hasActiveFilters && (
                  <span className="w-5 h-5 bg-gold-500 text-ink-900 text-xs font-bold rounded-full flex items-center justify-center">
                    {[search, selectedEra, selectedMaterial, selectedType, activeTab !== 'all'].filter(Boolean).length}
                  </span>
                )}
              </button>

              <Link
                href="/market/auction"
                className="flex items-center gap-2 px-6 py-3.5 bg-gold-gradient text-ink-900 font-bold rounded-xl hover:shadow-gold transition-all"
              >
                <Gavel className="w-5 h-5" />
                <span>拍卖专场</span>
              </Link>
            </div>
          </div>

          <div
            className={cn(
              'overflow-hidden transition-all duration-300',
              showFilters ? 'max-h-96 mb-6' : 'max-h-0'
            )}
          >
            <div className="p-6 bg-ink-800/50 border border-gold-500/10 rounded-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <label className="block text-cream-300 text-sm font-medium mb-2">
                    年代
                  </label>
                  <div className="relative">
                    <select
                      value={selectedEra}
                      onChange={(e) => setSelectedEra(e.target.value)}
                      className="w-full px-4 py-2.5 bg-ink-700 border border-ink-600 rounded-lg text-cream-200 appearance-none focus:outline-none focus:border-gold-500/50 transition-colors"
                    >
                      <option value="">全部年代</option>
                      {ERA_OPTIONS.map((era) => (
                        <option key={era} value={era}>
                          {era}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-cream-300 text-sm font-medium mb-2">
                    材质
                  </label>
                  <div className="relative">
                    <select
                      value={selectedMaterial}
                      onChange={(e) => setSelectedMaterial(e.target.value)}
                      className="w-full px-4 py-2.5 bg-ink-700 border border-ink-600 rounded-lg text-cream-200 appearance-none focus:outline-none focus:border-gold-500/50 transition-colors"
                    >
                      <option value="">全部材质</option>
                      {MATERIAL_OPTIONS.map((material) => (
                        <option key={material} value={material}>
                          {material}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-cream-300 text-sm font-medium mb-2">
                    交易方式
                  </label>
                  <div className="relative">
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full px-4 py-2.5 bg-ink-700 border border-ink-600 rounded-lg text-cream-200 appearance-none focus:outline-none focus:border-gold-500/50 transition-colors"
                    >
                      {TYPE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-cream-300 text-sm font-medium mb-2">
                    排序
                  </label>
                  <div className="relative">
                    <select
                      value={`${sortBy}-${sortOrder}`}
                      onChange={(e) => {
                        const [by, order] = e.target.value.split('-');
                        setSortBy(by);
                        setSortOrder(order);
                      }}
                      className="w-full px-4 py-2.5 bg-ink-700 border border-ink-600 rounded-lg text-cream-200 appearance-none focus:outline-none focus:border-gold-500/50 transition-colors"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <option key={`${option.value}-desc`} value={`${option.value}-desc`}>
                          {option.label}（降序）
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {hasActiveFilters && (
                <div className="mt-6 pt-4 border-t border-ink-700 flex justify-end">
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 text-ink-400 hover:text-cream-300 text-sm transition-colors"
                  >
                    重置筛选
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
            {[
              { key: 'all', label: '全部', icon: TrendingUp },
              { key: 'fixed', label: '一口价', icon: Tag },
              { key: 'auction', label: '拍卖', icon: Gavel },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as 'all' | 'fixed' | 'auction')}
                className={cn(
                  'flex items-center gap-2 px-5 py-2.5 rounded-xl border transition-all whitespace-nowrap',
                  activeTab === tab.key
                    ? 'bg-gold-gradient text-ink-900 border-transparent font-bold'
                    : 'bg-ink-800 border-ink-600 text-ink-300 hover:border-gold-500/30'
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mb-6">
            <p className="text-ink-400">
              共 <span className="text-gold-400 font-medium">{filteredTransactions.length}</span> 件商品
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
          ) : filteredTransactions.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredTransactions.map((transaction, index) => (
                <div
                  key={transaction.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <TransactionCard transaction={transaction} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-ink-800 flex items-center justify-center">
                <Filter className="w-10 h-10 text-ink-500" />
              </div>
              <h3 className="text-xl font-serif text-cream-300 mb-2">暂无符合条件的商品</h3>
              <p className="text-ink-400 mb-6">尝试调整筛选条件或搜索关键词</p>
              <button
                onClick={handleReset}
                className="px-6 py-2.5 bg-gold-500/20 text-gold-400 rounded-lg hover:bg-gold-500/30 transition-colors"
              >
                重置筛选
              </button>
            </div>
          )}

          {pagination.pages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12">
              <button
                onClick={() => setPagination((prev) => ({ ...prev, page: prev.page - 1 }))}
                disabled={pagination.page === 1}
                className="px-4 py-2 bg-ink-800 border border-ink-600 rounded-lg text-cream-300 hover:border-gold-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                上一页
              </button>
              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setPagination((prev) => ({ ...prev, page }))}
                  className={cn(
                    'w-10 h-10 rounded-lg font-medium transition-colors',
                    pagination.page === page
                      ? 'bg-gold-gradient text-ink-900'
                      : 'bg-ink-800 border border-ink-600 text-cream-300 hover:border-gold-500/50'
                  )}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setPagination((prev) => ({ ...prev, page: prev.page + 1 }))}
                disabled={pagination.page === pagination.pages}
                className="px-4 py-2 bg-ink-800 border border-ink-600 rounded-lg text-cream-300 hover:border-gold-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                下一页
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
