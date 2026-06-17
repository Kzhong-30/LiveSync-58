'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Star,
  Award,
  BadgeCheck,
  User,
  Calendar,
  Gem,
  MessageSquare,
  SearchCheck,
  ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';
import { formatDate, formatPrice, getStatusText, getStatusColor } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface Expert {
  id: string;
  userId: string;
  specialties: string[];
  bio: string;
  certificate?: string;
  fee: number;
  rating: number;
  appraisalCount: number;
  reviewCount: number;
  isVerified: boolean;
  createdAt: string;
  user: {
    id: string;
    name: string;
    avatar?: string;
    email: string;
  };
  appraisals: Array<{
    id: string;
    status: string;
    authenticity?: boolean;
    eraEstimate?: string;
    valueEstimate?: string;
    opinion?: string;
    description: string;
    createdAt: string;
    applicant: {
      id: string;
      name: string;
      avatar?: string;
    };
    item: {
      id: string;
      name: string;
      images: string[];
    };
  }>;
  reviews: Array<{
    id: string;
    rating: number;
    content: string;
    createdAt: string;
    user: {
      id: string;
      name: string;
      avatar?: string;
    };
  }>;
}

export default function ExpertDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [expert, setExpert] = useState<Expert | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'appraisals' | 'reviews'>('appraisals');

  useEffect(() => {
    fetchExpert();
  }, [params.id]);

  const fetchExpert = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/experts/${params.id}`);
      if (!res.ok) {
        throw new Error('专家不存在');
      }
      const data = await res.json();
      setExpert(data);
    } catch (error) {
      console.error('获取专家详情失败:', error);
      router.push('/experts');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-pulse">
          <div className="h-64 bg-ink-800 rounded-xl mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="h-8 bg-ink-800 rounded" />
              <div className="h-4 bg-ink-800 rounded w-3/4" />
              <div className="h-4 bg-ink-800 rounded w-1/2" />
            </div>
          </div>
        </div>
      </div>
    </div>
    );
  }

  if (!expert) {
    return null;
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/experts"
          className="inline-flex items-center gap-2 text-ink-400 hover:text-gold-400 transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          返回专家列表
        </Link>

        <div className="bg-ink-800/50 border border-gold-500/20 rounded-xl overflow-hidden mb-8">
          <div className="h-48 bg-gradient-to-r from-gold-600/20 via-gold-500/10 to-ink-800" />
          
          <div className="px-8 pb-8 -mt-20">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="relative">
                <div className="w-40 h-40 rounded-2xl overflow-hidden border-4 border-ink-800 bg-ink-800">
                  {expert.user.avatar ? (
                    <img
                      src={expert.user.avatar}
                      alt={expert.user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="w-20 h-20 text-gold-400" />
                    </div>
                  )}
                </div>
                {expert.isVerified && (
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center shadow-lg">
                    <BadgeCheck className="w-7 h-7 text-ink-900" />
                  </div>
                )}
              </div>

              <div className="flex-1">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-3xl font-serif font-bold text-cream-100">
                        {expert.user.name}
                      </h1>
                      {expert.isVerified && (
                        <span className="px-3 py-1 bg-gold-500/20 text-gold-400 text-sm font-medium rounded-full">
                        认证专家
                        </span>
                      )}
                    </div>
                    <p className="text-ink-400">{expert.user.email}
                    </p>
                  </div>

                  <Link
                    href={`/appraisal/request?expertId=${expert.id}`}
                    className="btn-primary inline-flex items-center gap-2"
                  >
                    <SearchCheck className="w-5 h-5" />
                    预约鉴定
                  </Link>
                </div>

                <div className="flex flex-wrap gap-6 mt-6">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 rounded-lg bg-gold-500/20 flex items-center justify-center">
                      <Star className="w-6 h-6 text-gold-400 fill-current" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-cream-100">
                        {Number(expert.rating).toFixed(1)}
                      </p>
                      <p className="text-xs text-ink-400">综合评分</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <Award className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-cream-100">
                        {expert.appraisalCount}
                      </p>
                      <p className="text-xs text-ink-400">鉴定次数</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-cream-100">
                        {expert.reviewCount || expert.reviews.length}
                      </p>
                      <p className="text-xs text-ink-400">用户评价</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 rounded-lg bg-cinnabar-500/20 flex items-center justify-center">
                      <Gem className="w-6 h-6 text-cinnabar-400" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gold-400">
                        {formatPrice(expert.fee)}
                      </p>
                      <p className="text-xs text-ink-400">鉴定费用</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6">
              <h2 className="text-xl font-serif font-bold text-cream-100 mb-4">
                个人简介
              </h2>
              <p className="text-cream-300 leading-relaxed">
                {expert.bio}
              </p>
            </div>

            <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6">
              <h2 className="text-xl font-serif font-bold text-cream-100 mb-4">
                擅长领域
              </h2>
              <div className="flex flex-wrap gap-2">
                  {expert.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="px-4 py-2 bg-gold-500/10 border border-gold-500/30 text-gold-400 rounded-lg text-sm font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
              </div>
            </div>

            <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl overflow-hidden">
              <div className="flex border-b border-ink-700">
                <button
                  onClick={() => setActiveTab('appraisals')}
                  className={cn(
                    'flex-1 px-6 py-4 text-sm font-medium transition-colors',
                    activeTab === 'appraisals'
                      ? 'text-gold-400 border-b-2 border-gold-400 bg-gold-500/5'
                      : 'text-cream-400 hover:text-cream-200'
                  )}
                >
                  鉴定记录 ({expert.appraisals.length}
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={cn(
                    'flex-1 px-6 py-4 text-sm font-medium transition-colors',
                    activeTab === 'reviews'
                      ? 'text-gold-400 border-b-2 border-gold-400 bg-gold-500/5'
                      : 'text-cream-400 hover:text-cream-200'
                  )}
                >
                  用户评价 ({expert.reviews.length})
                </button>
              </div>

              <div className="p-6">
                {activeTab === 'appraisals' ? (
                  <div className="space-y-4">
                    {expert.appraisals.length > 0 ? (
                      expert.appraisals.map((appraisal) => (
                        <div
                          key={appraisal.id}
                          className="p-4 bg-ink-700/50 rounded-xl border border-ink-600"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              {appraisal.item.images[0] && (
                                <img
                                  src={appraisal.item.images[0]}
                                  alt={appraisal.item.name}
                                  className="w-16 h-16 rounded-lg object-cover"
                                />
                              )}
                              <div>
                                <h4 className="font-medium text-cream-100">
                                  {appraisal.item.name}
                                </h4>
                                <p className="text-sm text-ink-400">
                                  申请人：{appraisal.applicant.name}
                                </p>
                              </div>
                            </div>
                            <span
                              className={cn(
                                'px-3 py-1 text-xs font-medium rounded-full',
                                getStatusColor(appraisal.status)
                              )}
                            >
                              {getStatusText(appraisal.status)}
                            </span>
                          </div>
                          {appraisal.status === 'COMPLETED' && (
                            <div className="mt-3 pt-3 border-t border-ink-600">
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <span className="text-ink-400">年代判断：
                                  </span>
                                  <span className="text-cream-200">
                                    {appraisal.eraEstimate || '待评估'}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-ink-400">估值：
                                  </span>
                                  <span className="text-gold-400 font-medium">
                                    {appraisal.valueEstimate
                                      ? formatPrice(appraisal.valueEstimate)
                                      : '待评估'}
                                  </span>
                                </div>
                              </div>
                              {appraisal.opinion && (
                                <p className="mt-2 text-sm text-cream-300">
                                  <span className="text-ink-400">专家意见：
                                  </span>
                                  {appraisal.opinion}
                                </p>
                              )}
                            </div>
                          )}
                          <div className="flex items-center gap-4 mt-3 text-xs text-ink-500">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {formatDate(appraisal.createdAt)}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-ink-400">
                        <Award className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        暂无鉴定记录
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {expert.reviews.length > 0 ? (
                      expert.reviews.map((review) => (
                        <div
                          key={review.id}
                          className="p-4 bg-ink-700/50 rounded-xl border border-ink-600"
                        >
                          <div className="flex items-start gap-3">
                            {review.user.avatar ? (
                              <img
                                src={review.user.avatar}
                                alt={review.user.name}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                            ) : (
                                <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center">
                                  <User className="w-5 h-5 text-gold-400" />
                                </div>
                            )}
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-medium text-cream-100">
                                  {review.user.name}
                                </span>
                                <span className="text-xs text-ink-500">
                                  {formatDate(review.createdAt)}
                                </span>
                              </div>
                              <div className="flex items-center gap-1 mb-2">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={cn(
                                      'w-4 h-4',
                                      i < review.rating
                                        ? 'text-gold-400 fill-current'
                                        : 'text-ink-600'
                                    )}
                                  />
                                ))}
                              </div>
                              <p className="text-sm text-cream-300">
                                {review.content}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-ink-400">
                        <MessageSquare className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        暂无用户评价
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6">
              <h3 className="text-lg font-serif font-bold text-cream-100 mb-4">
                资质证书
              </h3>
              {expert.certificate ? (
                <img
                  src={expert.certificate}
                  alt="资质证书"
                  className="w-full aspect-video rounded-lg object-cover border border-gold-500/20"
                />
              ) : (
                <div className="text-center py-8 text-ink-400">
                  <BadgeCheck className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  暂无资质证书展示
                </div>
              )}
            </div>

            <div className="bg-gradient-to-br from-gold-500/10 to-ink-800 border border-gold-500/20 rounded-xl p-6">
              <h3 className="text-lg font-serif font-bold text-cream-100 mb-4">
                鉴定服务说明
              </h3>
              <ul className="space-y-3 text-sm text-cream-300">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-gold-400 mt-1.5 flex-shrink-0" />
                  <span>专业鉴定，提供书面鉴定报告</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-gold-400 mt-1.5 flex-shrink-0" />
                  <span>包含年代、材质、真伪、估值等全面分析</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-gold-400 mt-1.5 flex-shrink-0" />
                  <span>3-5个工作日内完成鉴定</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-gold-400 mt-1.5 flex-shrink-0" />
                  <span>鉴定结果如有异议可申请复核</span>
                </li>
              </ul>
              
              <div className="mt-6 pt-6 border-t border-gold-500/20">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-ink-400">鉴定费用</span>
                  <span className="text-2xl font-bold text-gold-400">
                    {formatPrice(expert.fee)}
                  </span>
                </div>
                <Link
                  href={`/appraisal/request?expertId=${expert.id}`}
                  className="btn-primary w-full text-center"
                >
                  立即预约鉴定
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
