'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  Ruler,
  MapPin,
  User,
  CheckCircle,
  XCircle,
  Clock,
  ShoppingCart,
  Gavel,
  SearchCheck,
  ChevronLeft,
  ChevronRight,
  Gem,
  AlertCircle,
  Share2,
  Heart,
  Edit3,
  Trash2,
} from 'lucide-react';
import {
  cn,
  formatDate,
  formatPrice,
  formatDateTime,
  getStatusColor,
  getStatusText,
} from '@/lib/utils';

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
  updatedAt: string;
  owner: {
    id: string;
    name: string;
    avatar?: string | null;
  };
  appraisal?: {
    id: string;
    status: string;
    authenticity?: boolean | null;
    eraEstimate?: string | null;
    valueEstimate?: string | null;
    opinion?: string | null;
    images: string[];
    description: string;
    fee: string;
    completedAt?: string | null;
    createdAt: string;
    expert: {
      id: string;
      specialties: string[];
      bio: string;
      rating: string;
      appraisalCount: number;
      isVerified: boolean;
      user: {
        id: string;
        name: string;
        avatar?: string | null;
      };
    };
  } | null;
  transaction?: {
    id: string;
    type: string;
    price: string;
    currentBid?: string | null;
    endTime?: string | null;
    status: string;
    createdAt: string;
    seller: {
      id: string;
      name: string;
      avatar?: string | null;
    };
    buyer?: {
      id: string;
      name: string;
      avatar?: string | null;
    } | null;
    bids: {
      id: string;
      amount: string;
      createdAt: string;
      user: {
        id: string;
        name: string;
        avatar?: string | null;
      };
    }[];
  } | null;
}

const mockItem: Item = {
  id: '1',
  name: '清代青花瓷瓶',
  era: '清',
  material: '瓷器',
  size: '高35cm 口径12cm',
  origin: '家传',
  description:
    '此瓶为清代乾隆年间官窑精品，通体施白釉，釉色温润如玉。瓶身以青花绘缠枝莲纹，线条流畅，发色纯正，层次分明。颈部绘蕉叶纹，肩部绘如意云头纹，近足处绘莲瓣纹。整体构图严谨，繁而不乱，具有典型的乾隆官窑风格。底书"大清乾隆年制"六字三行篆书款，字体工整有力。\n\n此瓶历经二百余年风雨，保存完好，釉面光润如新。青花发色浓艳，层次丰富，具有水墨画般的艺术效果。器形端庄大气，比例协调，是清代官窑瓷器中的珍品。\n\n来源可靠，为藏家祖辈代代相传之物，具有极高的收藏价值和历史文化价值。',
  images: [
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1596727147705-61a532a659bd?auto=format&fit=crop&w=1200&q=90',
    'https://images.unsplash.com/photo-1605782654582-56e04e691b1b?auto=format&fit=crop&w=1200&q=90',
  ],
  ownerId: '1',
  isForSale: true,
  createdAt: '2024-01-15T10:30:00Z',
  updatedAt: '2024-01-15T10:30:00Z',
  owner: { id: '1', name: '张伯驹', avatar: null },
  appraisal: {
    id: '1',
    status: 'COMPLETED',
    authenticity: true,
    eraEstimate: '清乾隆年间（约1760年）',
    valueEstimate: '500000.00',
    opinion:
      '经鉴定，此瓶确为清代乾隆年间官窑真品。器形规整，釉色温润，青花发色纯正，具有典型的乾隆官窑特征。款识字体工整，符合乾隆官窑款识风格。保存状态极佳，具有极高的艺术价值和收藏价值。\n\n建议妥善保管，避免阳光直射和温度剧烈变化。如需进一步修复或保养，建议咨询专业文物修复机构。',
    images: [],
    description: '完整器，无冲无裂，釉面光润',
    fee: '2000.00',
    completedAt: '2024-01-20T14:30:00Z',
    createdAt: '2024-01-16T09:00:00Z',
    expert: {
      id: '1',
      specialties: ['瓷器', '玉器', '青铜器'],
      bio: '故宫博物院退休研究员，从事文物鉴定工作四十余年，尤其擅长明清瓷器鉴定。',
      rating: '4.9',
      appraisalCount: 1256,
      isVerified: true,
      user: {
        id: '2',
        name: '李专家',
        avatar: null,
      },
    },
  },
  transaction: {
    id: '1',
    type: 'FIXED',
    price: '680000.00',
    status: 'LISTED',
    createdAt: '2024-01-15T10:30:00Z',
    seller: {
      id: '1',
      name: '张伯驹',
      avatar: null,
    },
    bids: [],
  },
};

export default function ItemDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [item, setItem] = useState<Item | null>(mockItem);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await fetch(`/api/items/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setItem(data);
        }
      } catch (error) {
        console.error('Failed to fetch item:', error);
        setItem(mockItem);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [params.id]);

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      const response = await fetch(`/api/items/${params.id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        router.push('/items');
      }
    } catch (error) {
      console.error('Failed to delete item:', error);
    } finally {
      setDeleteLoading(false);
      setShowDeleteConfirm(false);
    }
  };

  const handlePrevImage = () => {
    if (!item) return;
    setCurrentImageIndex((prev) =>
      prev === 0 ? item.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    if (!item) return;
    setCurrentImageIndex((prev) =>
      prev === item.images.length - 1 ? 0 : prev + 1
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900 flex items-center justify-center">
        <div className="text-center">
          <Gem className="w-12 h-12 text-gold-500 animate-spin mx-auto mb-4" />
          <p className="text-ink-400">加载中...</p>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-ink-500 mx-auto mb-4" />
          <h2 className="text-2xl font-serif text-cream-300 mb-2">藏品不存在</h2>
          <p className="text-ink-400 mb-6">该藏品可能已被删除或不存在</p>
          <Link
            href="/items"
            className="px-6 py-2.5 bg-gold-gradient text-ink-900 font-medium rounded-lg"
          >
            返回藏品列表
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <Link
              href="/items"
              className="inline-flex items-center gap-2 text-ink-400 hover:text-gold-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回藏品列表</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-ink-800 border border-gold-500/10">
                <img
                  src={item.images[currentImageIndex]}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />

                {item.images.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-ink-900/70 hover:bg-ink-900 text-cream-200 rounded-full flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-ink-900/70 hover:bg-ink-900 text-cream-200 rounded-full flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {item.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={cn(
                        'w-2 h-2 rounded-full transition-all',
                        currentImageIndex === index
                          ? 'bg-gold-500 w-6'
                          : 'bg-ink-400/50 hover:bg-ink-400'
                      )}
                    />
                  ))}
                </div>
              </div>

              {item.images.length > 1 && (
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                  {item.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={cn(
                        'aspect-square rounded-lg overflow-hidden border-2 transition-all',
                        currentImageIndex === index
                          ? 'border-gold-500 ring-2 ring-gold-500/30'
                          : 'border-transparent hover:border-gold-500/50'
                      )}
                    >
                      <img
                        src={image}
                        alt={`${item.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-gold-500/10 text-gold-400 text-sm font-medium rounded-full">
                        {item.era}
                      </span>
                      <span className="px-3 py-1 bg-ink-700 text-ink-300 text-sm font-medium rounded-full">
                        {item.material}
                      </span>
                      {item.isForSale && (
                        <span className="px-3 py-1 bg-cinnabar-500/20 text-cinnabar-400 text-sm font-medium rounded-full">
                          在售
                        </span>
                      )}
                    </div>
                    <h1 className="text-3xl md:text-4xl font-serif font-bold text-cream-100">
                      {item.name}
                    </h1>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors',
                      isFavorite
                        ? 'bg-cinnabar-500/20 border-cinnabar-500/50 text-cinnabar-400'
                        : 'bg-ink-800 border-ink-600 text-ink-300 hover:border-gold-500/50'
                    )}
                  >
                    <Heart
                      className={cn('w-4 h-4', isFavorite && 'fill-current')}
                    />
                    <span>收藏</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-ink-800 border border-ink-600 text-ink-300 rounded-lg hover:border-gold-500/50 transition-colors">
                    <Share2 className="w-4 h-4" />
                    <span>分享</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-ink-800 border border-ink-600 text-ink-300 rounded-lg hover:border-gold-500/50 transition-colors">
                    <Edit3 className="w-4 h-4" />
                    <span>编辑</span>
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-ink-800 border border-ink-600 text-red-400 rounded-lg hover:border-red-500/50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>删除</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-ink-800/50 rounded-xl border border-gold-500/10">
                    <div className="flex items-center gap-2 text-ink-400 text-sm mb-1">
                      <Calendar className="w-4 h-4 text-gold-500/70" />
                      <span>年代</span>
                    </div>
                    <p className="text-cream-200 font-medium">{item.era}</p>
                  </div>
                  <div className="p-4 bg-ink-800/50 rounded-xl border border-gold-500/10">
                    <div className="flex items-center gap-2 text-ink-400 text-sm mb-1">
                      <Ruler className="w-4 h-4 text-gold-500/70" />
                      <span>材质</span>
                    </div>
                    <p className="text-cream-200 font-medium">{item.material}</p>
                  </div>
                  <div className="p-4 bg-ink-800/50 rounded-xl border border-gold-500/10">
                    <div className="flex items-center gap-2 text-ink-400 text-sm mb-1">
                      <Ruler className="w-4 h-4 text-gold-500/70" />
                      <span>尺寸</span>
                    </div>
                    <p className="text-cream-200 font-medium">{item.size}</p>
                  </div>
                  <div className="p-4 bg-ink-800/50 rounded-xl border border-gold-500/10">
                    <div className="flex items-center gap-2 text-ink-400 text-sm mb-1">
                      <MapPin className="w-4 h-4 text-gold-500/70" />
                      <span>来源</span>
                    </div>
                    <p className="text-cream-200 font-medium">{item.origin}</p>
                  </div>
                </div>

                <div className="p-5 bg-ink-800/50 rounded-xl border border-gold-500/10 mb-6">
                  <h3 className="text-lg font-serif font-bold text-cream-100 mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                    藏品描述
                  </h3>
                  <div className="text-ink-300 leading-relaxed whitespace-pre-line">
                    {item.description}
                  </div>
                </div>

                <div className="p-5 bg-ink-800/50 rounded-xl border border-gold-500/10 mb-6">
                  <h3 className="text-lg font-serif font-bold text-cream-100 mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                    藏家信息
                  </h3>
                  <div className="flex items-center gap-4">
                    {item.owner.avatar ? (
                      <img
                        src={item.owner.avatar}
                        alt={item.owner.name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-gold-500/30"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-gold-500/20 flex items-center justify-center border-2 border-gold-500/30">
                        <User className="w-6 h-6 text-gold-400" />
                      </div>
                    )}
                    <div>
                      <p className="text-cream-200 font-medium text-lg">
                        {item.owner.name}
                      </p>
                      <p className="text-ink-400 text-sm">
                        发布于 {formatDate(item.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>

                {item.transaction && (
                  <div className="p-6 bg-gradient-to-br from-gold-500/10 to-transparent rounded-2xl border border-gold-500/30">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-serif font-bold text-cream-100 flex items-center gap-2">
                        {item.transaction.type === 'AUCTION' ? (
                          <Gavel className="w-5 h-5 text-gold-400" />
                        ) : (
                          <ShoppingCart className="w-5 h-5 text-gold-400" />
                        )}
                        {item.transaction.type === 'AUCTION' ? '拍卖中' : '一口价'}
                      </h3>
                      <span
                        className={cn(
                          'px-3 py-1 text-sm font-medium rounded-full',
                          getStatusColor(item.transaction.status)
                        )}
                      >
                        {getStatusText(item.transaction.status)}
                      </span>
                    </div>

                    <div className="mb-6">
                      <p className="text-ink-400 text-sm mb-1">
                        {item.transaction.type === 'AUCTION'
                          ? '当前出价'
                          : '售价'}
                      </p>
                      <p className="text-4xl font-bold text-gold-400">
                        {formatPrice(item.transaction.price)}
                      </p>
                      {item.transaction.type === 'AUCTION' &&
                        item.transaction.currentBid && (
                          <p className="text-ink-400 text-sm mt-1">
                            起拍价：{formatPrice(item.transaction.currentBid)}
                          </p>
                        )}
                    </div>

                    <div className="flex gap-3">
                      <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-gold-gradient text-ink-900 font-bold rounded-xl hover:shadow-gold transition-all">
                        {item.transaction.type === 'AUCTION' ? (
                          <>
                            <Gavel className="w-5 h-5" />
                            <span>出价竞拍</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-5 h-5" />
                            <span>立即购买</span>
                          </>
                        )}
                      </button>
                      <button className="px-6 py-3.5 bg-ink-800 border border-gold-500/30 text-gold-400 font-medium rounded-xl hover:bg-gold-500/10 transition-colors">
                        联系卖家
                      </button>
                    </div>
                  </div>
                )}

                {!item.appraisal && (
                  <div className="p-6 bg-ink-800/50 rounded-2xl border border-gold-500/10">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                        <SearchCheck className="w-6 h-6 text-gold-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-serif font-bold text-cream-100 mb-2">
                          申请专业鉴定
                        </h3>
                        <p className="text-ink-400 text-sm mb-4">
                          邀请平台权威专家为您的藏品进行专业鉴定，获得鉴定证书和估值建议。
                        </p>
                        <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold-gradient text-ink-900 font-bold rounded-lg hover:shadow-gold transition-all">
                          <SearchCheck className="w-4 h-4" />
                          <span>申请鉴定</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {item.appraisal && (
            <div className="mt-10">
              <h2 className="text-2xl font-serif font-bold text-cream-100 mb-6 flex items-center gap-3">
                <SearchCheck className="w-7 h-7 text-gold-400" />
                鉴定报告
              </h2>

              <div className="bg-ink-800/50 rounded-2xl border border-gold-500/10 overflow-hidden">
                <div className="p-6 bg-gradient-to-r from-gold-500/10 to-transparent border-b border-gold-500/10">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span
                        className={cn(
                          'px-4 py-2 text-sm font-medium rounded-full flex items-center gap-2',
                          getStatusColor(item.appraisal.status)
                        )}
                      >
                        {item.appraisal.status === 'COMPLETED' ? (
                          item.appraisal.authenticity ? (
                            <>
                              <CheckCircle className="w-4 h-4" />
                              真品
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4" />
                              仿品
                            </>
                          )
                        ) : (
                          <>
                            <Clock className="w-4 h-4" />
                            {getStatusText(item.appraisal.status)}
                          </>
                        )}
                      </span>
                      {item.appraisal.status === 'COMPLETED' &&
                        item.appraisal.valueEstimate && (
                          <div className="text-ink-400">
                            <span className="text-sm">专家估值：</span>
                            <span className="text-2xl font-bold text-gold-400 ml-2">
                              {formatPrice(item.appraisal.valueEstimate)}
                            </span>
                          </div>
                        )}
                    </div>
                    <div className="text-ink-400 text-sm">
                      鉴定日期：{formatDate(item.appraisal.completedAt || item.appraisal.createdAt)}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {item.appraisal.eraEstimate && (
                      <div className="p-4 bg-ink-700/50 rounded-xl">
                        <p className="text-ink-400 text-sm mb-1">断代结论</p>
                        <p className="text-cream-200 font-medium">
                          {item.appraisal.eraEstimate}
                        </p>
                      </div>
                    )}
                    <div className="p-4 bg-ink-700/50 rounded-xl">
                      <p className="text-ink-400 text-sm mb-1">品相描述</p>
                      <p className="text-cream-200 font-medium">
                        {item.appraisal.description}
                      </p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-serif font-bold text-cream-100 mb-3">
                      专家鉴定意见
                    </h4>
                    <div className="p-5 bg-ink-700/30 rounded-xl text-ink-300 leading-relaxed whitespace-pre-line">
                      {item.appraisal.opinion}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-ink-700">
                    <h4 className="text-lg font-serif font-bold text-cream-100 mb-4">
                      鉴定专家
                    </h4>
                    <div className="flex items-center gap-4">
                      {item.appraisal.expert.user.avatar ? (
                        <img
                          src={item.appraisal.expert.user.avatar}
                          alt={item.appraisal.expert.user.name}
                          className="w-16 h-16 rounded-full object-cover border-2 border-gold-500/30"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-gold-500/20 flex items-center justify-center border-2 border-gold-500/30">
                          <User className="w-7 h-7 text-gold-400" />
                        </div>
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-cream-200 font-medium text-lg">
                            {item.appraisal.expert.user.name}
                          </p>
                          {item.appraisal.expert.isVerified && (
                            <span className="px-2 py-0.5 bg-gold-500/20 text-gold-400 text-xs font-medium rounded-full flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" />
                              已认证
                            </span>
                          )}
                        </div>
                        <p className="text-ink-400 text-sm mb-2">
                          {item.appraisal.expert.bio}
                        </p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-gold-400 flex items-center gap-1">
                            ★ {item.appraisal.expert.rating}
                          </span>
                          <span className="text-ink-400">
                            已鉴定 {item.appraisal.expert.appraisalCount} 件
                          </span>
                          <span className="text-ink-400">
                            擅长：{item.appraisal.expert.specialties.join('、')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/80 backdrop-blur-sm">
          <div className="bg-ink-800 border border-gold-500/20 rounded-2xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-cream-100">
                  确认删除
                </h3>
                <p className="text-ink-400 text-sm">
                  此操作不可撤销，您确定要删除此藏品吗？
                </p>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                disabled={deleteLoading}
                className="flex-1 px-4 py-2.5 bg-ink-700 text-cream-300 rounded-lg hover:bg-ink-600 transition-colors disabled:opacity-50"
              >
                取消
              </button>
              <button
                onClick={handleDelete}
                disabled={deleteLoading}
                className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {deleteLoading ? (
                  <>
                    <Clock className="w-4 h-4 animate-spin" />
                    <span>删除中...</span>
                  </>
                ) : (
                  <span>确认删除</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
