'use client';

import { User } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

interface CommentItemProps {
  comment: {
    id: string;
    content: string;
    createdAt: string;
    author: {
      id: string;
      name: string;
      avatar?: string | null;
    };
  };
}

export default function CommentItem({ comment }: CommentItemProps) {
  return (
    <div className="flex gap-3 py-4 border-b border-ink-700 last:border-b-0">
      <div className="flex-shrink-0">
        {comment.author.avatar ? (
          <img
            src={comment.author.avatar}
            alt={comment.author.name}
            className="w-9 h-9 rounded-full object-cover border-2 border-gold-500/20"
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-gold-500/10 flex items-center justify-center border-2 border-gold-500/20">
            <User className="w-4 h-4 text-gold-400" />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium text-cream-200">{comment.author.name}</span>
          <span className="text-xs text-ink-500">{formatDateTime(comment.createdAt)}</span>
        </div>
        <p className="text-cream-300 text-sm leading-relaxed whitespace-pre-wrap">
          {comment.content}
        </p>
      </div>
    </div>
  );
}
