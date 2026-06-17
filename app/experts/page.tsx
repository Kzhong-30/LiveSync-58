'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, BadgeCheck, Star, Award, User } from 'lucide-react';
import ExpertCard from '@/components/ExpertCard';
import { cn } from '@/lib/utils';

const specialties = [
  '全部',
  '陶瓷瓷器',
  '书画古籍',
  '玉器珠宝',
  '青铜器',
  '家具木器',
  '钱币邮票',
  '杂项收藏',
];

interface Expert {
  id: string;
  userId: string;
  specialties: string[];
  bio: string;
  fee: number;
  rating: number;
  appraisalCount: number;
  reviewCount: number;
  isVerified: boolean;
  user: {
    id: string;
    name: string;
    avatar?: string;
  };
}

export default function ExpertsPage() {
  const [experts, setExperts] = useState<Expert[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpecialty, setSelectedSpecialty] = useState('全部');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchExperts();
  }, [selectedSpecialty, verifiedOnly]);

  const fetchExperts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedSpecialty !== '全部') {
        params.set('specialty', selectedSpecialty);
      }
      if (verifiedOnly) {
        params.set('isVerified', 'true');
      }

      const res = await fetch(`/api/experts?${params.toString()}`);
      const data = await res.json();
      setExperts(data);
    } catch (error) {
      console.error('获取专家列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredExperts = experts.filter(
    (expert) =>
      expert.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expert.bio.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-cream-100 mb-4 text-shadow-gold">
            专家智库
          </h1>
          <p className="text-ink-400 max-w-2xl mx-auto">
            汇聚国内顶尖古董鉴定专家，为您的藏品提供专业、权威的鉴定服务
          </p>
        </div>

        <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
              <input
                type="text"
                placeholder="搜索专家姓名、擅长领域..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-ink-700 border border-ink-600 rounded-lg text-cream-200 placeholder-ink-400 focus:outline-none focus:border-gold-500 transition-colors"
              />
            </div>

            <div className="flex items-center gap-3">
              <Filter className="w-5 h-5 text-gold-400" />
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="w-4 h-4 rounded border-ink-600 text-gold-500 focus:ring-gold-500"
                />
                <span className="text-cream-300 text-sm">仅显示认证专家</span>
              </label>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {specialties.map((specialty) => (
              <button
                key={specialty}
                onClick={() => setSelectedSpecialty(specialty)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                  selectedSpecialty === specialty
                    ? 'bg-gold-500 text-ink-900'
                    : 'bg-ink-700 text-cream-300 hover:bg-ink-600'
                )}
              >
                {specialty}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6 animate-pulse"
            >
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 rounded-full bg-ink-700" />
                <div className="flex-1">
                  <div className="h-6 bg-ink-700 rounded w-24 mb-2" />
                  <div className="h-4 bg-ink-700 rounded w-32 mb-3" />
                  <div className="h-4 bg-ink-700 rounded w-full mb-2" />
                  <div className="h-4 bg-ink-700 rounded w-3/4" />
                </div>
              </div>
            </div>
          ))
        ) : filteredExperts.length > 0 ? (
          filteredExperts.map((expert) => (
            <ExpertCard key={expert.id} expert={expert} />
          ))
        ) : (
          <div className="col-span-full text-center py-16">
            <User className="w-16 h-16 text-ink-600 mx-auto mb-4" />
            <p className="text-ink-400">暂无符合条件的专家</p>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
