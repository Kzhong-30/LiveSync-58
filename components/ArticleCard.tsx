'use client';

import Link from 'next/link';
import { Eye, Clock, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ArticleCardProps {
  article: {
    id: string;
    title: string;
    summary: string;
    content: string;
    category: string;
    coverImage: string;
    views: number;
    publishDate: string;
    author: string;
  };
  variant?: 'grid' | 'list';
}

const categoryColors: Record<string, string> = {
  '古董分类': 'bg-blue-500/20 text-blue-400',
  '鉴定技巧': 'bg-green-500/20 text-green-400',
  '市场行情': 'bg-gold-500/20 text-gold-400',
  '收藏知识': 'bg-purple-500/20 text-purple-400',
  '历史文化': 'bg-red-500/20 text-red-400',
};

export default function ArticleCard({ article, variant = 'grid' }: ArticleCardProps) {
  if (variant === 'list') {
    return (
      <Link
        href={`/wiki/article/${article.id}`}
        className="group flex gap-4 p-4 bg-ink-800/30 border border-gold-500/10 rounded-xl hover:border-gold-500/30 transition-all duration-300"
      >
        <div className="flex-shrink-0 w-32 h-24 rounded-lg overflow-hidden">
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={cn('px-2 py-0.5 text-xs font-medium rounded-full', categoryColors[article.category] || 'bg-ink-700 text-cream-400')}>
              {article.category}
            </span>
          </div>
          <h3 className="text-lg font-serif font-semibold text-cream-100 mb-2 group-hover:text-gold-400 transition-colors line-clamp-1">
            {article.title}
          </h3>
          <p className="text-ink-400 text-sm line-clamp-2 mb-2">
            {article.summary}
          </p>
          <div className="flex items-center gap-4 text-ink-500 text-xs">
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" />
              <span>{article.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{article.publishDate}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              <span>{article.views} 阅读</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/wiki/article/${article.id}`}
      className="group bg-ink-800/50 border border-gold-500/10 rounded-xl overflow-hidden hover:border-gold-500/30 hover:shadow-card transition-all duration-300"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent opacity-60" />
        <div className="absolute top-3 left-3">
          <span className={cn('px-2.5 py-1 text-xs font-medium rounded-full', categoryColors[article.category] || 'bg-ink-700 text-cream-400')}>
            {article.category}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-serif font-semibold text-cream-100 mb-2 group-hover:text-gold-400 transition-colors line-clamp-2 h-14">
          {article.title}
        </h3>
        <p className="text-ink-400 text-sm line-clamp-2 mb-4 h-10">
          {article.summary}
        </p>
        <div className="flex items-center justify-between text-ink-500 text-xs">
          <div className="flex items-center gap-1">
            <User className="w-3 h-3" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{article.publishDate}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              <span>{article.views}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
