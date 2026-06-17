'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  User,
  Gem,
  SearchCheck,
  Store,
  Edit,
  Mail,
  Phone,
  Calendar,
  Shield,
  BadgeCheck,
  ArrowRight,
} from 'lucide-react';
import ProfileSidebar from '@/components/ProfileSidebar';
import { formatDate, formatPrice } from '@/lib/utils';

interface UserData {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  avatar?: string | null;
  role: string;
  createdAt: string;
  expert?: {
    id: string;
    specialties: string[];
    fee: number;
    rating: number;
    appraisalCount: number;
    isVerified: boolean;
  } | null;
  _count?: {
    items: number;
    appraisals: number;
    selling: number;
    posts: number;
  };
}

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
    if (session) {
      fetchUserData();
    }
  }, [session, status, router]);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/users/${session?.user.id}`);
      if (res.ok) {
        const data = await res.json();
        setUserData(data);
      } else {
        setUserData({
          id: session!.user.id,
          name: session!.user.name,
          email: session!.user.email,
          phone: null,
          avatar: session!.user.avatar || null,
          role: session!.user.role,
          createdAt: new Date().toISOString(),
          expert: null,
          _count: {
            items: 0,
            appraisals: 0,
            selling: 0,
            posts: 0,
          },
        });
      }
    } catch (error) {
      console.error('获取用户数据失败:', error);
      setUserData({
        id: session!.user.id,
        name: session!.user.name,
        email: session!.user.email,
        phone: null,
        avatar: session!.user.avatar || null,
        role: session!.user.role,
        createdAt: new Date().toISOString(),
        expert: null,
        _count: {
          items: 0,
          appraisals: 0,
          selling: 0,
          posts: 0,
        },
      });
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!session || !userData) {
    return null;
  }

  const stats = [
    { label: '我的藏品', value: userData._count?.items || 0, icon: Gem, href: '/profile/items', color: 'text-gold-400 bg-gold-500/20' },
    { label: '我的鉴定', value: userData._count?.appraisals || 0, icon: SearchCheck, href: '/profile/appraisals', color: 'text-blue-400 bg-blue-500/20' },
    { label: '我的交易', value: userData._count?.selling || 0, icon: Store, href: '/profile/transactions', color: 'text-green-400 bg-green-500/20' },
    { label: '我的帖子', value: userData._count?.posts || 0, icon: Shield, href: '/profile/posts', color: 'text-purple-400 bg-purple-500/20' },
  ];

  const quickLinks = [
    { label: '发布藏品', href: '/items/new', icon: Gem },
    { label: '申请鉴定', href: '/appraisal/request', icon: SearchCheck },
    { label: '查看专家', href: '/experts', icon: BadgeCheck },
    { label: '浏览百科', href: '/wiki', icon: Shield },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <ProfileSidebar user={userData} />
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-serif font-bold text-cream-100">
                  个人资料
                </h2>
                <Link
                  href="/profile/settings"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink-700 text-cream-300 rounded-lg text-sm hover:bg-gold-500 hover:text-ink-900 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  编辑资料
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-ink-700 flex items-center justify-center">
                      <User className="w-5 h-5 text-gold-400" />
                    </div>
                    <div>
                      <p className="text-xs text-ink-500">用户名</p>
                      <p className="text-cream-200">{userData.name}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-ink-700 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-gold-400" />
                    </div>
                    <div>
                      <p className="text-xs text-ink-500">邮箱</p>
                      <p className="text-cream-200">{userData.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-ink-700 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-gold-400" />
                    </div>
                    <div>
                      <p className="text-xs text-ink-500">手机号</p>
                      <p className="text-cream-200">{userData.phone || '未设置'}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-ink-700 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-gold-400" />
                    </div>
                    <div>
                      <p className="text-xs text-ink-500">用户角色</p>
                      <p className="text-cream-200">
                        {userData.role === 'EXPERT' ? '认证专家' : userData.role === 'ADMIN' ? '管理员' : '普通用户'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-ink-700 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-gold-400" />
                    </div>
                    <div>
                      <p className="text-xs text-ink-500">注册时间</p>
                      <p className="text-cream-200">{formatDate(userData.createdAt)}</p>
                    </div>
                  </div>

                  {userData.expert && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-ink-700 flex items-center justify-center">
                        <BadgeCheck className="w-5 h-5 text-gold-400" />
                      </div>
                      <div>
                        <p className="text-xs text-ink-500">专家状态</p>
                        <p className="text-cream-200">
                          {userData.expert.isVerified ? '已认证' : '认证中'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {userData.expert && (
                <div className="mt-6 p-4 bg-gold-500/10 border border-gold-500/30 rounded-xl">
                  <h3 className="text-lg font-serif font-bold text-gold-400 mb-3">
                    专家信息
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-ink-400 mb-1">鉴定费用</p>
                      <p className="text-xl font-bold text-cream-100">
                        {formatPrice(userData.expert.fee)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-ink-400 mb-1">综合评分</p>
                      <p className="text-xl font-bold text-gold-400">
                        {Number(userData.expert.rating).toFixed(1)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-ink-400 mb-1">鉴定次数</p>
                      <p className="text-xl font-bold text-cream-100">
                        {userData.expert.appraisalCount}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs text-ink-400 mb-2">擅长领域</p>
                    <div className="flex flex-wrap gap-2">
                      {userData.expert.specialties.map((specialty) => (
                        <span
                          key={specialty}
                          className="px-3 py-1 bg-gold-500/20 text-gold-400 text-xs rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <Link
                  key={stat.label}
                  href={stat.href}
                  className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-5 hover:border-gold-500/30 transition-all group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', stat.color)}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-ink-600 group-hover:text-gold-400 transition-colors" />
                  </div>
                  <p className="text-2xl font-bold text-cream-100 mb-1">{stat.value}</p>
                  <p className="text-sm text-ink-400">{stat.label}</p>
                </Link>
              ))}
            </div>

            <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6">
              <h2 className="text-xl font-serif font-bold text-cream-100 mb-4">
                快捷操作
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {quickLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="flex flex-col items-center gap-2 p-4 bg-ink-700/30 rounded-xl border border-transparent hover:border-gold-500/30 hover:bg-ink-700/50 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center group-hover:bg-gold-500/40 transition-colors">
                      <link.icon className="w-6 h-6 text-gold-400" />
                    </div>
                    <span className="text-sm text-cream-300 group-hover:text-gold-400 transition-colors">
                      {link.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {!userData.expert && (
              <div className="bg-gradient-to-r from-gold-500/10 to-ink-800 border border-gold-500/20 rounded-xl p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-cream-100 mb-2">
                      成为认证专家
                    </h3>
                    <p className="text-ink-400">
                      拥有专业鉴定知识？申请成为认证专家，为藏友提供专业鉴定服务，获取收益
                    </p>
                  </div>
                  <button className="btn-primary whitespace-nowrap">
                    立即申请
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
