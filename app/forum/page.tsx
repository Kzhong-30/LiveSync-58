'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import {
  MessageCircle,
  Plus,
  TrendingUp,
  Eye,
  Heart,
  Sparkles,
  HelpCircle,
  Users,
} from 'lucide-react';
import ForumPostCard from '@/components/ForumPostCard';
import { cn, getCategoryText } from '@/lib/utils';

interface Post {
  id: string;
  title: string;
  content: string;
  images: string[];
  category: string;
  views: number;
  likes: number;
  createdAt: string;
  author: {
    id: string;
    name: string;
    avatar?: string | null;
  };
  _count: {
    comments: number;
  };
}

const categories = [
  { key: 'ALL', name: '全部', icon: MessageCircle, color: 'text-gold-400' },
  { key: 'SHOW', name: '晒宝', icon: Sparkles, color: 'text-gold-400' },
  { key: 'ASK', name: '求鉴定', icon: HelpCircle, color: 'text-blue-400' },
  { key: 'SHARE', name: '经验分享', icon: Users, color: 'text-green-400' },
];

export default function ForumPage() {
  const { data: session } = useSession();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  });

  useEffect(() => {
    fetchPosts();
  }, [selectedCategory, page]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedCategory !== 'ALL') {
        params.set('category', selectedCategory);
      }
      params.set('page', page.toString());
      params.set('limit', '10');

      const res = await fetch(`/api/forum?${params.toString()}`);
      const data = await res.json();
      setPosts(data.posts);
      setPagination(data.pagination);
    } catch (error) {
      console.error('获取帖子列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const hotTopics = [
    { id: '1', title: '大家帮看看这个青花瓷是哪个年代的？', views: 2345, category: 'ASK' },
    { id: '2', title: '新入手的和田玉籽料，分享给大家欣赏', views: 1890, category: 'SHOW' },
    { id: '3', title: '浅谈清代官窑瓷器的收藏价值', views: 3456, category: 'SHARE' },
    { id: '4', title: '祖传的翡翠镯子，求专家鉴定估价', views: 4567, category: 'ASK' },
    { id: '5', title: '我的钱币收藏册，历时十年终于集齐了！', views: 2789, category: 'SHOW' },
  ];

  const activeUsers = [
    { id: '1', name: '藏友老张', posts: 156, avatar: null },
    { id: '2', name: '鉴赏人', posts: 134, avatar: null },
    { id: '3', name: '玉见你', posts: 112, avatar: null },
    { id: '4', name: '瓷器爱好者', posts: 98, avatar: null },
    { id: '5', name: '古泉斋主', posts: 87, avatar: null },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-serif font-bold text-cream-100 mb-2 text-shadow-gold">
              藏友社区
            </h1>
            <p className="text-ink-400">
              与百万藏友交流分享，晒宝鉴宝，共同成长
            </p>
          </div>
          {session ? (
            <Link
              href="/forum/new"
              className="btn-primary inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              发布新帖
            </Link>
          ) : (
            <Link
              href="/login"
              className="btn-primary inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              登录发帖
            </Link>
          )}
        </div>

        <div className="flex gap-8">
          <div className="flex-1">
            <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-4 mb-6">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.key}
                    onClick={() => {
                      setSelectedCategory(category.key);
                      setPage(1);
                    }}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
                      selectedCategory === category.key
                        ? 'bg-gold-500 text-ink-900'
                        : 'bg-ink-700 text-cream-300 hover:bg-ink-600'
                    )}
                  >
                    <category.icon className="w-4 h-4" />
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-5 animate-pulse"
                  >
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-ink-700" />
                      <div className="flex-1">
                        <div className="h-4 bg-ink-700 rounded w-24 mb-2" />
                        <div className="h-6 bg-ink-700 rounded w-full mb-2" />
                        <div className="h-4 bg-ink-700 rounded w-3/4" />
                      </div>
                    </div>
                  </div>
                ))
              ) : posts.length > 0 ? (
                posts.map((post) => (
                  <ForumPostCard key={post.id} post={post} />
                ))
              ) : (
                <div className="text-center py-16 bg-ink-800/30 border border-gold-500/10 rounded-xl">
                  <MessageCircle className="w-16 h-16 text-ink-600 mx-auto mb-4" />
                  <p className="text-ink-400 mb-4">暂无帖子</p>
                  {session && (
                    <Link
                      href="/forum/new"
                      className="btn-primary inline-flex items-center gap-2"
                    >
                      <Plus className="w-5 h-5" />
                      发布第一篇帖子
                    </Link>
                  )}
                </div>
              )}
            </div>

            {pagination.pages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 bg-ink-700 text-cream-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-ink-600 transition-colors"
                >
                  上一页
                </button>
                {Array.from({ length: pagination.pages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={cn(
                      'w-10 h-10 rounded-lg font-medium transition-colors',
                      page === i + 1
                        ? 'bg-gold-500 text-ink-900'
                        : 'bg-ink-700 text-cream-300 hover:bg-ink-600'
                    )}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(pagination.pages, p + 1))}
                  disabled={page === pagination.pages}
                  className="px-4 py-2 bg-ink-700 text-cream-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-ink-600 transition-colors"
                >
                  下一页
                </button>
              </div>
            )}
          </div>

          <div className="hidden lg:block w-80 space-y-6">
            <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-gold-400" />
                <h3 className="text-lg font-serif font-bold text-cream-100">
                  热门话题
                </h3>
              </div>
              <div className="space-y-3">
                {hotTopics.map((topic, index) => (
                  <Link
                    key={topic.id}
                    href={`/forum/${topic.id}`}
                    className="block group"
                  >
                    <div className="flex items-start gap-3">
                      <span className={cn(
                        'flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-sm font-bold',
                        index < 3
                          ? 'bg-gold-500 text-ink-900'
                          : 'bg-ink-700 text-ink-400'
                      )}>
                        {index + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-cream-300 group-hover:text-gold-400 transition-colors line-clamp-2">
                          {topic.title}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={cn(
                            'px-2 py-0.5 text-xs rounded-full',
                            topic.category === 'SHOW' ? 'bg-gold-500/20 text-gold-400' :
                            topic.category === 'ASK' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-green-500/20 text-green-400'
                          )}>
                            {getCategoryText(topic.category)}
                          </span>
                          <div className="flex items-center gap-1 text-xs text-ink-500">
                            <Eye className="w-3 h-3" />
                            {topic.views}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-gold-400" />
                <h3 className="text-lg font-serif font-bold text-cream-100">
                  活跃用户
                </h3>
              </div>
              <div className="space-y-3">
                {activeUsers.map((user, index) => (
                  <div
                    key={user.id}
                    className="flex items-center gap-3"
                  >
                    <span className={cn(
                      'flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold',
                      index < 3
                        ? 'bg-gold-500 text-ink-900'
                        : 'bg-ink-700 text-ink-400'
                    )}>
                      {index + 1}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center">
                      <span className="text-xs text-gold-400 font-medium">
                        {user.name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-cream-300 truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-ink-500">
                        {user.posts} 篇帖子
                      </p>
                    </div>
                    <Heart className="w-4 h-4 text-ink-600" />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-gold-500/10 to-ink-800 border border-gold-500/20 rounded-xl p-6">
              <h3 className="text-lg font-serif font-bold text-cream-100 mb-3">
                社区公约
              </h3>
              <ul className="space-y-2 text-sm text-cream-300">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 flex-shrink-0" />
                  <span>尊重他人，文明交流</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 flex-shrink-0" />
                  <span>严禁发布虚假信息</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 flex-shrink-0" />
                  <span>禁止广告和商业推广</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 flex-shrink-0" />
                  <span>保护个人隐私信息</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
