'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Filter, Plus, ChevronDown, SlidersHorizontal, X, Gem } from 'lucide-react';
import { ItemCard } from '@/components/ItemCard';
import { cn } from '@/lib/utils';

interface Item {
  id: string;
  name: string;
  era: string;
  material: string;
  size: string;
  origin: string;
  description: string;
  images: string[];
  ownerId: string;
  isForSale: boolean;
  createdAt: string;
  owner?: {
    id: string;
    name: string;
    avatar?: string | null;
  };
  appraisal?: {
    id: string;
    status: string;
    authenticity?: boolean | null;
    valueEstimate?: string | null;
  } | null;
  transaction?: {
    id: string;
    type: string;
    price: string;
    status: string;
  } | null;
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

const SORT_OPTIONS = [
  { value: 'createdAt', label: '最新发布' },
  { value: 'name', label: '名称排序' },
];

const mockItems: Item[] = [
  {
    id: '1',
    name: '清代青花瓷瓶',
    era: '清',
    material: '瓷器',
    size: '高35cm 口径12cm',
    origin: '家传',
    description: '清代乾隆年间官窑青花瓷瓶，釉色温润，绘有缠枝莲纹，保存完好。',
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80',
    ],
    ownerId: '1',
    isForSale: true,
    createdAt: '2024-01-15T10:30:00Z',
    owner: { id: '1', name: '张伯驹', avatar: null },
    appraisal: {
      id: '1',
      status: 'COMPLETED',
      authenticity: true,
      valueEstimate: '500000.00',
    },
    transaction: {
      id: '1',
      type: 'FIXED',
      price: '680000.00',
      status: 'LISTED',
    },
  },
  {
    id: '2',
    name: '和田玉貔貅摆件',
    era: '近现代',
    material: '玉器',
    size: '长15cm 高10cm',
    origin: '拍卖行购入',
    description: '新疆和田白玉籽料雕刻，玉质细腻温润，雕工精湛，寓意吉祥。',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    ],
    ownerId: '2',
    isForSale: false,
    createdAt: '2024-01-14T15:20:00Z',
    owner: { id: '2', name: '李清照', avatar: null },
    appraisal: {
      id: '2',
      status: 'IN_PROGRESS',
    },
  },
  {
    id: '3',
    name: '商代青铜鼎',
    era: '商周秦汉',
    material: '青铜器',
    size: '高45cm 口径38cm',
    origin: '考古发掘',
    description: '商代晚期青铜鼎，器形庄重，铭文清晰，具有重要历史价值。',
    images: [
      'https://images.unsplash.com/photo-1596727147705-61a532a659bd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605782654582-56e04e691b1b?auto=format&fit=crop&w=800&q=80',
    ],
    ownerId: '3',
    isForSale: true,
    createdAt: '2024-01-13T09:15:00Z',
    owner: { id: '3', name: '王国维', avatar: null },
    appraisal: {
      id: '3',
      status: 'COMPLETED',
      authenticity: true,
      valueEstimate: '2800000.00',
    },
    transaction: {
      id: '2',
      type: 'AUCTION',
      price: '3000000.00',
      status: 'LISTED',
    },
  },
  {
    id: '4',
    name: '齐白石虾趣图',
    era: '近现代',
    material: '书画',
    size: '纵68cm 横45cm',
    origin: '家传',
    description: '齐白石晚年精品，水墨淋漓，虾态生动，款识印章完整。',
    images: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80',
    ],
    ownerId: '1',
    isForSale: false,
    createdAt: '2024-01-12T14:00:00Z',
    owner: { id: '1', name: '张伯驹', avatar: null },
    appraisal: null,
  },
  {
    id: '5',
    name: '宋代汝窑天青釉洗',
    era: '宋辽金',
    material: '瓷器',
    size: '直径13cm 高4cm',
    origin: '海外回流',
    description: '宋代汝窑珍品，天青色釉，开片细腻，包浆自然。',
    images: [
      'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=800&q=80',
    ],
    ownerId: '4',
    isForSale: true,
    createdAt: '2024-01-11T11:45:00Z',
    owner: { id: '4', name: '马未都', avatar: null },
    appraisal: {
      id: '4',
      status: 'COMPLETED',
      authenticity: true,
      valueEstimate: '12000000.00',
    },
    transaction: {
      id: '3',
      type: 'FIXED',
      price: '15000000.00',
      status: 'LISTED',
    },
  },
  {
    id: '6',
    name: '清代紫檀木家具',
    era: '清',
    material: '家具',
    size: '长120cm 宽60cm 高80cm',
    origin: '拍卖行购入',
    description: '清代中期紫檀木雕花条案，材质珍贵，工艺精湛，包浆浑厚。',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    ],
    ownerId: '2',
    isForSale: true,
    createdAt: '2024-01-10T16:30:00Z',
    owner: { id: '2', name: '李清照', avatar: null },
    appraisal: {
      id: '5',
      status: 'PENDING',
    },
    transaction: {
      id: '4',
      type: 'AUCTION',
      price: '280000.00',
      status: 'LISTED',
    },
  },
];

export default function ItemsPage() {
  const [items, setItems] = useState<Item[]>(mockItems);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 12,
    total: mockItems.length,
    pages: 1,
  });

  const [search, setSearch] = useState('');
  const [selectedEra, setSelectedEra] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [isForSale, setIsForSale] = useState<string>('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showFilters, setShowFilters] = useState(false);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        search,
        era: selectedEra,
        material: selectedMaterial,
        isForSale,
        sortBy,
        sortOrder,
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
      });

      const response = await fetch(`/api/items?${params}`);
      if (response.ok) {
        const data = await response.json();
        setItems(data.items);
        setPagination(data.pagination);
      } else {
        setItems(mockItems);
      }
    } catch (error) {
      console.error('Failed to fetch items:', error);
      setItems(mockItems);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, [search, selectedEra, selectedMaterial, isForSale, sortBy, sortOrder]);

  useEffect(() => {
    fetchItems();
  }, [search, selectedEra, selectedMaterial, isForSale, sortBy, sortOrder, pagination.page]);

  const handleReset = () => {
    setSearch('');
    setSelectedEra('');
    setSelectedMaterial('');
    setIsForSale('');
    setSortBy('createdAt');
    setSortOrder('desc');
    setShowFilters(false);
  };

  const hasActiveFilters = search || selectedEra || selectedMaterial || isForSale;

  return (
    <div className="min-h-screen bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gold-500/10 border border-gold-500/30 rounded-full mb-6">
              <Gem className="w-6 h-6 text-gold-400" />
              <span className="text-gold-400 font-medium">藏品库</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-cream-100 mb-4">
              探索传世珍藏
            </h1>
            <p className="text-ink-400 text-lg max-w-2xl mx-auto">
              汇聚民间珍藏，传承华夏文明。在这里，每一件藏品都诉说着一段历史。
            </p>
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
                    {[search, selectedEra, selectedMaterial, isForSale].filter(Boolean).length}
                  </span>
                )}
              </button>

              <Link
                href="/items/new"
                className="flex items-center gap-2 px-6 py-3.5 bg-gold-gradient text-ink-900 font-bold rounded-xl hover:shadow-gold transition-all"
              >
                <Plus className="w-5 h-5" />
                <span>发布藏品</span>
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
                    出售状态
                  </label>
                  <div className="relative">
                    <select
                      value={isForSale}
                      onChange={(e) => setIsForSale(e.target.value)}
                      className="w-full px-4 py-2.5 bg-ink-700 border border-ink-600 rounded-lg text-cream-200 appearance-none focus:outline-none focus:border-gold-500/50 transition-colors"
                    >
                      <option value="">全部</option>
                      <option value="true">在售</option>
                      <option value="false">非卖</option>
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

          <div className="flex items-center justify-between mb-6">
            <p className="text-ink-400">
              共 <span className="text-gold-400 font-medium">{pagination.total}</span> 件藏品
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
          ) : items.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <ItemCard item={item} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-ink-800 flex items-center justify-center">
                <Filter className="w-10 h-10 text-ink-500" />
              </div>
              <h3 className="text-xl font-serif text-cream-300 mb-2">暂无符合条件的藏品</h3>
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
