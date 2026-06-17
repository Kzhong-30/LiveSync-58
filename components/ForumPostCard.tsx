'use client';

import Link from 'next/link';
import { MessageCircle, Heart, Eye, User, Image as ImageIcon } from 'lucide-react';
import { formatDateTime, getCategoryColor, getCategoryText } from '@/lib/utils';

interface ForumPostCardProps {
  post: {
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
  };
}

export default function ForumPostCard({ post }: ForumPostCardProps) {
  return (
    <Link
      href={`/forum/${post.id}`}
      className="group bg-ink-800/50 border border-gold-500/10 rounded-xl p-5 hover:border-gold-500/30 hover:shadow-card transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          {post.author.avatar ? (
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-gold-500/30"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center border-2 border-gold-500/30">
              <User className="w-5 h-5 text-gold-400" />
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getCategoryColor(post.category)}`}>
              {getCategoryText(post.category)}
            </span>
            <span className="text-ink-400 text-sm">{post.author.name}</span>
            <span className="text-ink-500 text-xs">{formatDateTime(post.createdAt)}</span>
          </div>

          <h3 className="text-lg font-serif font-semibold text-cream-100 mb-2 group-hover:text-gold-400 transition-colors line-clamp-1">
            {post.title}
          </h3>

          <p className="text-ink-400 text-sm line-clamp-2 mb-3">
            {post.content}
          </p>

          {post.images.length > 0 && (
            <div className="flex gap-2 mb-3 overflow-x-auto scrollbar-hide">
              {post.images.slice(0, 3).map((image, index) => (
                <div key={index} className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden">
                  <img
                    src={image}
                    alt={`附图 ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              {post.images.length > 3 && (
                <div className="flex-shrink-0 w-20 h-20 rounded-lg bg-ink-700 flex items-center justify-center">
                  <div className="text-center">
                    <ImageIcon className="w-5 h-5 text-ink-400 mx-auto mb-1" />
                    <span className="text-xs text-ink-400">+{post.images.length - 3}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center gap-6 text-ink-400 text-sm">
            <div className="flex items-center gap-1.5 hover:text-gold-400 transition-colors">
              <Eye className="w-4 h-4" />
              <span>{post.views}</span>
            </div>
            <div className="flex items-center gap-1.5 hover:text-gold-400 transition-colors">
              <Heart className="w-4 h-4" />
              <span>{post.likes}</span>
            </div>
            <div className="flex items-center gap-1.5 hover:text-gold-400 transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span>{post._count.comments}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
