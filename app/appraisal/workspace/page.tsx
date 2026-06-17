'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
  SearchCheck,
  Clock,
  CheckCircle,
  Loader2,
  User,
  AlertCircle,
  BarChart3,
  TrendingUp,
  Users,
} from 'lucide-react';
import AppraisalCard from '@/components/AppraisalCard';
import { cn, formatPrice } from '@/lib/utils';

interface Appraisal {
  id: string;
  status: string;
  description: string;
  fee: number;
  createdAt: string | Date;
  images: string[];
  expert?: {
    id: string;
    user: {
      id: string;
      name: string;
      avatar?: string;
    };
  };
  applicant?: {
    id: string;
    name: string;
    avatar?: string;
  };
  item?: {
    id: string;
    name: string;
    images: string[];
  };
}

type TabType = 'pending' | 'in_progress' | 'completed';

export default function ExpertWorkspacePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('pending');
  const [appraisals, setAppraisals] = useState<Appraisal[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    pending: 0, inProgress: 0, completed: 0, totalEarnings: 0 });

  useEffect(() => {
    if (status === 'loading') return;
    
    if (status === 'unauthenticated') {
      router.push('/login?callbackUrl=/appraisal/workspace');
      return;
    }

    if (session?.user?.role !== 'EXPERT') {
      router.push('/appraisal');
      return;
    }

    fetchAppraisals();
  }, [status, session, router, activeTab]);

  const fetchAppraisals = async () => {
    setLoading(true);
    try {
      const statusMap: Record<TabType, string> = {
        pending: 'PAID',
        in_progress: 'IN_PROGRESS',
        completed: 'COMPLETED',
      };

      const res = await fetch(`/api/appraisals?status=${statusMap[activeTab]}`);
      if (res.ok) {
        const data = await res.json();
        setAppraisals(data);
      }

      const [pendingRes, inProgressRes, completedRes] = await Promise.all([
        fetch('/api/appraisals?status=PAID'),
        fetch('/api/appraisals?status=IN_PROGRESS'),
        fetch('/api/appraisals?status=COMPLETED'),
      ]);

      const [pendingData, inProgressData, completedData] = await Promise.all([
        pendingRes.json(),
        inProgressRes.json(),
        completedRes.json(),
      ]);

      const totalEarnings = completedData.reduce((sum: number, a: Appraisal) => sum + Number(a.fee), 0);

      setStats({
        pending: pendingData.length,
        inProgress: inProgressData.length,
        completed: completedData.length,
        totalEarnings,
      });
    } catch (error) {
      console.error('获取鉴定列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStartAppraisal = async (id: string) => {
    try {
      const res = await fetch(`/api/appraisals/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'IN_PROGRESS' }),
      });
      if (res.ok) {
        fetchAppraisals();
      }
    } catch (error) {
      console.error('开始鉴定失败:', error);
    }
  };

  const handleCompleteAppraisal = async (id: string) => {
    router.push(`/appraisal/${id}`);
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-gold-400 animate-spin" />
      </div>
    );
  }

  const tabs = [
    { key: 'pending', label: '待鉴定', icon: Clock, count: stats.pending },
    { key: 'in_progress', label: '鉴定中', icon: SearchCheck, count: stats.inProgress },
    { key: 'completed', label: '已完成', icon: CheckCircle, count: stats.completed },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold text-cream-100 mb-2">
            鉴定师工作台
          </h1>
          <p className="text-cream-400">
            管理您的鉴定订单，为藏友提供专业鉴定服务
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-400" />
              </div>
              <span className="text-yellow-400 text-sm">待鉴定</span>
            </div>
            <p className="text-3xl font-bold text-cream-100">{stats.pending}</p>
          </div>

          <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <SearchCheck className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-blue-400 text-sm">鉴定中</span>
            </div>
            <p className="text-3xl font-bold text-cream-100">{stats.inProgress}</p>
          </div>

          <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <span className="text-green-400 text-sm">已完成</span>
            </div>
            <p className="text-3xl font-bold text-cream-100">{stats.completed}</p>
          </div>

          <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-gold-500/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-gold-400" />
              </div>
              <span className="text-gold-400 text-sm">累计收入</span>
            </div>
            <p className="text-3xl font-bold text-gold-400">
              {formatPrice(stats.totalEarnings)}
            </p>
          </div>
        </div>

        {session?.user && (
          <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20 mb-8">
            <div className="flex items-center gap-6">
              {session.user.avatar ? (
                <img
                  src={session.user.avatar}
                  alt={session.user.name}
                  className="w-20 h-20 rounded-full object-cover border-2 border-gold-500/30"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-gold-500/20 flex items-center justify-center border-2 border-gold-500/30">
                  <User className="w-10 h-10 text-gold-400" />
                </div>
              )}
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-cream-100 mb-1">
                  {session.user.name}
                </h2>
                <p className="text-cream-400 mb-3">{session.user.email}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4 text-gold-400" />
                    <span className="text-cream-300">累计鉴定 {stats.completed} 件</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-gold-400" />
                    <span className="text-cream-300">评分 5.0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-ink-800/50 rounded-xl border border-gold-500/20 overflow-hidden">
          <div className="flex border-b border-ink-700">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as TabType)}
                className={cn(
                  'flex-1 flex items-center justify-center gap-2 px-6 py-4 font-medium transition-colors relative',
                  activeTab === tab.key
                    ? 'text-gold-400'
                    : 'text-cream-400 hover:text-cream-200'
                )}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
                {tab.count > 0 && (
                  <span className={cn(
                    'px-2 py-0.5 rounded-full text-xs',
                    activeTab === tab.key
                      ? 'bg-gold-500/20 text-gold-400'
                      : 'bg-ink-700 text-cream-400'
                  )}>
                    {tab.count}
                  </span>
                )}
                {activeTab === tab.key && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500" />
                )}
              </button>
            ))}
          </div>

          <div className="p-6">
            {loading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 text-gold-400 animate-spin" />
              </div>
            ) : appraisals.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-ink-700 flex items-center justify-center">
                  <AlertCircle className="w-8 h-8 text-ink-500" />
                </div>
                <h3 className="text-lg font-medium text-cream-300 mb-2">
                  {activeTab === 'pending' && '暂无待鉴定订单'}
                  {activeTab === 'in_progress' && '暂无进行中的鉴定'}
                  {activeTab === 'completed' && '暂无已完成的鉴定'}
                </h3>
                <p className="text-cream-400 text-sm">
                  {activeTab === 'pending' && '新的鉴定订单将在此显示'}
                  {activeTab === 'in_progress' && '开始鉴定后，订单将在此显示'}
                  {activeTab === 'completed' && '完成的鉴定将在此显示'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {appraisals.map((appraisal) => (
                  <AppraisalCard
                    key={appraisal.id}
                    appraisal={appraisal}
                    showActions
                    onStart={handleStartAppraisal}
                    onComplete={handleCompleteAppraisal}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
