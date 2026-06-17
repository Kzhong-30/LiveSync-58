'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Calendar,
  Ruler,
  MapPin,
  User,
  Tag,
  Gavel,
  CheckCircle,
  XCircle,
  Clock,
  Shield,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react';
import { AuctionTimer } from '@/components/AuctionTimer';
import { BidHistory } from '@/components/BidHistory';
import { cn, formatPrice, formatDate, formatDateTime, getStatusText, getStatusColor } from '@/lib/utils';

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
      completedAt?: string | null;
      expert: {
        id: string;
        specialties: string[];
        bio: string;
        rating: string;
        user: {
          id: string;
          name: string;
          avatar?: string | null;
        };
      };
    } | null;
  };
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
  bids: Array<{
    id: string;
    amount: string;
    createdAt: string;
    user: {
      id: string;
      name: string;
      avatar?: string | null;
    };
  }>;
}

const mockTransaction: Transaction = {
  id: '1',
  type: 'AUCTION',
  price: '3000000.00',
  currentBid: '3800000.00',
  endTime: new Date(Date.now() + 86400000 * 2).toISOString(),
  status: 'LISTED',
  createdAt: '2024-01-13T09:15:00Z',
  item: {
    id: '1',
    name: '商代青铜鼎',
    era: '商周秦汉',
    material: '青铜器',
    size: '高45cm 口径38cm',
    origin: '考古发掘',
    description: '商代晚期青铜鼎，器形庄重，铭文清晰，具有重要历史价值。鼎身饰有饕餮纹，三足粗壮，双耳高耸，为商代青铜礼器之精品。经专家鉴定，此鼎为商代晚期王室用器，保存完好，具有极高的历史、艺术和收藏价值。',
    images: [
      'https://images.unsplash.com/photo-1596727147705-61a532a659bd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605782654582-56e04e691b1b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=800&q=80',
    ],
    owner: {
      id: '3',
      name: '王国维',
      avatar: null,
    },
    appraisal: {
      id: '1',
      status: 'COMPLETED',
      authenticity: true,
      eraEstimate: '商代晚期，约公元前1100年',
      valueEstimate: '2800000.00',
      opinion: '此鼎器形规整，纹饰精美，铭文清晰，为商代晚期典型器。经科学检测，其铸造工艺、合金成分均符合商代特征。通体保存完好，仅有轻微锈蚀，实为难得之珍品。建议收藏者妥善保管，避免潮湿环境。',
      completedAt: '2024-01-10T15:30:00Z',
      expert: {
        id: '1',
        specialties: ['青铜器', '古文字', '先秦史'],
        bio: '故宫博物院研究员，从事青铜器鉴定研究四十余年，国家文物鉴定委员会委员。',
        rating: '4.9',
        user: {
          id: '10',
          name: '李教授',
          avatar: null,
        },
      },
    },
  },
  seller: {
    id: '3',
    name: '王国维',
    avatar: null,
  },
  buyer: null,
  bids: [
    {
      id: '1',
      amount: '3800000.00',
      createdAt: '2024-01-15T10:30:00Z',
      user: { id: '4', name: '马未都', avatar: null },
    },
    {
      id: '2',
      amount: '3600000.00',
      createdAt: '2024-01-15T09:20:00Z',
      user: { id: '2', name: '李清照', avatar: null },
    },
    {
      id: '3',
      amount: '3400000.00',
      createdAt: '2024-01-14T16:45:00Z',
      user: { id: '5', name: '陈丹青', avatar: null },
    },
    {
      id: '4',
      amount: '3200000.00',
      createdAt: '2024-01-14T14:10:00Z',
      user: { id: '1', name: '张伯驹', avatar: null },
    },
    {
      id: '5',
      amount: '3000000.00',
      createdAt: '2024-01-13T09:15:00Z',
      user: { id: '6', name: '启功', avatar: null },
    },
  ],
};

export default function TransactionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [bidAmount, setBidAmount] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchTransaction = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/transactions/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setTransaction(data);
        if (data.type === 'AUCTION' && data.currentBid) {
          const minBid = parseFloat(data.currentBid) * 1.02;
          setBidAmount(Math.ceil(minBid / 100) * 100 + '');
        }
      } else {
        setTransaction(mockTransaction);
        if (mockTransaction.type === 'AUCTION' && mockTransaction.currentBid) {
          const minBid = parseFloat(mockTransaction.currentBid) * 1.02;
          setBidAmount(Math.ceil(minBid / 100) * 100 + '');
        }
      }
    } catch (error) {
      console.error('Failed to fetch transaction:', error);
      setTransaction(mockTransaction);
      if (mockTransaction.type === 'AUCTION' && mockTransaction.currentBid) {
        const minBid = parseFloat(mockTransaction.currentBid) * 1.02;
        setBidAmount(Math.ceil(minBid / 100) * 100 + '');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (params.id) {
      fetchTransaction();
    }
  }, [params.id]);

  const handleBid = async () => {
    if (!transaction) return;
    setActionLoading(true);
    setMessage(null);
    try {
      const response = await fetch(`/api/transactions/${transaction.id}/bid`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: bidAmount }),
      });
      if (response.ok) {
        setMessage({ type: 'success', text: '出价成功！' });
        fetchTransaction();
      } else {
        const data = await response.json();
        setMessage({ type: 'error', text: data.error || '出价失败' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: '出价失败，请稍后重试' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleBuy = async () => {
    if (!transaction) return;
    setActionLoading(true);
    setMessage(null);
    try {
      const response = await fetch(`/api/transactions/${transaction.id}/buy`, {
        method: 'POST',
      });
      if (response.ok) {
        setMessage({ type: 'success', text: '购买成功！' });
        fetchTransaction();
      } else {
        const data = await response.json();
        setMessage({ type: 'error', text: data.error || '购买失败' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: '购买失败，请稍后重试' });
    } finally {
      setActionLoading(false);
    }
  };

  const quickBid = (percentage: number) => {
    if (!transaction) return;
    const current = parseFloat(transaction.currentBid || transaction.price);
    const newBid = Math.ceil((current * (1 + percentage / 100)) / 100) * 100;
    setBidAmount(newBid + '');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-ink-700 rounded w-48 mb-8" />
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="aspect-square bg-ink-700 rounded-2xl" />
              <div className="space-y-6">
                <div className="h-12 bg-ink-700 rounded w-3/4" />
                <div className="h-6 bg-ink-700 rounded w-1/2" />
                <div className="h-32 bg-ink-700 rounded" />
                <div className="h-24 bg-ink-700 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!transaction) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-ink-500 mx-auto mb-4" />
          <h2 className="text-2xl font-serif text-cream-300 mb-2">商品不存在</h2>
          <p className="text-ink-400 mb-6">该商品可能已下架或不存在</p>
          <Link
            href="/market"
            className="px-6 py-3 bg-gold-gradient text-ink-900 font-bold rounded-xl hover:shadow-gold transition-all"
          >
            返回市场
          </Link>
        </div>
      </div>
    );
  }

  const isAuction = transaction.type === 'AUCTION';
  const currentPrice = transaction.currentBid || transaction.price;
  const minBid = isAuction ? parseFloat(currentPrice) * 1.02 : 0;
  const canInteract = transaction.status === 'LISTED';

  return (
    <div className="min-h-screen bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-ink-400 hover:text-cream-300 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              返回
            </button>
            <div className={cn(
              'px-3 py-1 rounded-full text-sm font-medium',
              getStatusColor(transaction.status)
            )}>
              {getStatusText(transaction.status)}
            </div>
            <div className={cn(
              'px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1',
              isAuction ? 'bg-cinnabar-500/20 text-cinnabar-400' : 'bg-green-500/20 text-green-400'
            )}>
              {isAuction ? <Gavel className="w-3 h-3" /> : <Tag className="w-3 h-3" />}
              {isAuction ? '拍卖' : '一口价'}
            </div>
          </div>

          {message && (
            <div className={cn(
              'mb-6 p-4 rounded-xl flex items-center gap-3',
              message.type === 'success'
                ? 'bg-green-500/20 border border-green-500/30 text-green-400'
                : 'bg-red-500/20 border border-red-500/30 text-red-400'
            )}>
              {message.type === 'success' ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <XCircle className="w-5 h-5" />
              )}
              {message.text}
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-ink-800 border border-gold-500/10">
                <img
                  src={transaction.item.images[currentImageIndex]}
                  alt={transaction.item.name}
                  className="w-full h-full object-cover"
                />
                {transaction.item.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex(
                        (prev) => prev === 0 ? transaction.item.images.length - 1 : prev - 1
                      )}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ink-900/80 text-cream-300 flex items-center justify-center hover:bg-ink-900 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setCurrentImageIndex(
                        (prev) => prev === transaction.item.images.length - 1 ? 0 : prev + 1
                      )}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ink-900/80 text-cream-300 flex items-center justify-center hover:bg-ink-900 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {transaction.item.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={cn(
                      'flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all',
                      currentImageIndex === index
                        ? 'border-gold-500'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    )}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-cream-100 mb-4">
                  {transaction.item.name}
                </h1>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="flex items-center gap-2 text-ink-400">
                    <Calendar className="w-4 h-4 text-gold-500/70" />
                    <span>{transaction.item.era}</span>
                  </div>
                  <div className="flex items-center gap-2 text-ink-400">
                    <Ruler className="w-4 h-4 text-gold-500/70" />
                    <span>{transaction.item.material}</span>
                  </div>
                  <div className="flex items-center gap-2 text-ink-400">
                    <MapPin className="w-4 h-4 text-gold-500/70" />
                    <span>{transaction.item.origin}</span>
                  </div>
                  <div className="flex items-center gap-2 text-ink-400">
                    <span className="text-gold-500/70 font-medium">尺</span>
                    <span>{transaction.item.size}</span>
                  </div>
                </div>
                <p className="text-ink-300 leading-relaxed">
                  {transaction.item.description}
                </p>
              </div>

              {transaction.item.appraisal?.status === 'COMPLETED' && (
                <div className="p-6 bg-gradient-to-r from-green-500/10 to-ink-800/50 border border-green-500/20 rounded-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-cream-100">鉴定报告</h3>
                      <p className="text-sm text-ink-400">已通过专家鉴定</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-ink-400">鉴定结果</span>
                      <span className="text-green-400 font-medium flex items-center gap-1">
                        <Shield className="w-4 h-4" />
                        {transaction.item.appraisal.authenticity ? '真品' : '赝品'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink-400">年代判定</span>
                      <span className="text-cream-200">{transaction.item.appraisal.eraEstimate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink-400">专家估值</span>
                      <span className="text-gold-400 font-bold text-xl">
                        {formatPrice(transaction.item.appraisal.valueEstimate)}
                      </span>
                    </div>
                    {transaction.item.appraisal.opinion && (
                      <div className="pt-3 border-t border-ink-700">
                        <p className="text-ink-400 text-sm mb-2">专家意见</p>
                        <p className="text-cream-300 text-sm leading-relaxed">
                          {transaction.item.appraisal.opinion}
                        </p>
                      </div>
                    )}
                    <div className="flex items-center gap-3 pt-3 border-t border-ink-700">
                      {transaction.item.appraisal.expert.user.avatar ? (
                        <img
                          src={transaction.item.appraisal.expert.user.avatar}
                          alt={transaction.item.appraisal.expert.user.name}
                          className="w-10 h-10 rounded-full object-cover border border-gold-500/30"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center">
                          <User className="w-5 h-5 text-gold-400" />
                        </div>
                      )}
                      <div className="flex-1">
                        <p className="text-cream-200 font-medium">
                          {transaction.item.appraisal.expert.user.name}
                        </p>
                        <p className="text-ink-500 text-xs">
                          {transaction.item.appraisal.expert.specialties.join(' · ')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-gold-400 font-medium">
                          ★ {transaction.item.appraisal.expert.rating}
                        </p>
                        <p className="text-ink-500 text-xs">
                          {formatDate(transaction.item.appraisal.completedAt)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {isAuction && transaction.endTime && canInteract && (
                <AuctionTimer endTime={transaction.endTime} onEnd={fetchTransaction} />
              )}

              <div className="p-6 bg-ink-800/50 border border-gold-500/10 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-ink-400">
                    {isAuction ? '起拍价' : '售价'}
                  </span>
                  <span className="text-2xl font-serif text-cream-200">
                    {formatPrice(transaction.price)}
                  </span>
                </div>
                {isAuction && (
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-ink-700">
                    <span className="text-ink-400">当前最高</span>
                    <span className="text-3xl font-serif font-bold text-gold-400">
                      {formatPrice(currentPrice)}
                    </span>
                  </div>
                )}

                {canInteract ? (
                  isAuction ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-ink-400 text-sm mb-2">
                          我的出价（最低加价 {formatPrice(minBid - parseFloat(currentPrice))}）
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-cream-300 font-bold">¥</span>
                          <input
                            type="number"
                            value={bidAmount}
                            onChange={(e) => setBidAmount(e.target.value)}
                            className="w-full pl-10 pr-4 py-4 bg-ink-700 border border-ink-600 rounded-xl text-cream-200 text-xl font-bold focus:outline-none focus:border-gold-500/50 transition-colors"
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {[2, 5, 10].map((percent) => (
                          <button
                            key={percent}
                            onClick={() => quickBid(percent)}
                            className="flex-1 py-2 bg-ink-700 border border-ink-600 rounded-lg text-cream-300 text-sm hover:border-gold-500/30 transition-colors"
                          >
                            +{percent}%
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={handleBid}
                        disabled={actionLoading || parseFloat(bidAmount) < minBid}
                        className="w-full py-4 bg-gold-gradient text-ink-900 font-bold text-lg rounded-xl hover:shadow-gold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <Gavel className="w-5 h-5" />
                        {actionLoading ? '出价中...' : '确认出价'}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={handleBuy}
                      disabled={actionLoading}
                      className="w-full py-4 bg-gold-gradient text-ink-900 font-bold text-lg rounded-xl hover:shadow-gold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      <Tag className="w-5 h-5" />
                      {actionLoading ? '购买中...' : `立即购买 ${formatPrice(transaction.price)}`}
                    </button>
                  )
                ) : (
                  <div className="text-center py-4">
                    <p className={cn(
                      'text-lg font-medium',
                      transaction.status === 'SOLD' ? 'text-gold-400' : 'text-ink-400'
                    )}>
                      {transaction.status === 'SOLD' ? '已成交' : getStatusText(transaction.status)}
                    </p>
                    {transaction.buyer && (
                      <p className="text-ink-500 text-sm mt-2">
                        买家：{transaction.buyer.name}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="p-6 bg-ink-800/50 border border-gold-500/10 rounded-2xl">
                <h3 className="font-bold text-cream-100 mb-4">卖家信息</h3>
                <div className="flex items-center gap-4">
                  {transaction.seller.avatar ? (
                    <img
                      src={transaction.seller.avatar}
                      alt={transaction.seller.name}
                      className="w-12 h-12 rounded-full object-cover border border-gold-500/30"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center">
                      <User className="w-6 h-6 text-gold-400" />
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="text-cream-200 font-medium">{transaction.seller.name}</p>
                    <p className="text-ink-500 text-sm">
                      <Clock className="w-3 h-3 inline mr-1" />
                      上架于 {formatDate(transaction.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {isAuction && (
            <div className="mb-12">
              <BidHistory
                bids={transaction.bids}
                currentPrice={currentPrice}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
