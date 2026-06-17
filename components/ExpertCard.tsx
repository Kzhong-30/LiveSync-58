'use client';

import Link from 'next/link';
import { Star, Award, BadgeCheck, User } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';

interface Expert {
  id: string;
  userId: string;
  specialties: string[];
  bio: string;
  fee: number;
  rating: number;
  appraisalCount: number;
  isVerified: boolean;
  user: {
    id: string;
    name: string;
    avatar?: string;
  };
}

interface ExpertCardProps {
  expert: Expert;
  selected?: boolean;
  onSelect?: (expert: Expert) => void;
  showSelectButton?: boolean;
}

export default function ExpertCard({
  expert,
  selected,
  onSelect,
  showSelectButton = false,
}: ExpertCardProps) {
  return (
    <div
      className={cn(
        'bg-ink-800/50 border rounded-xl p-6 transition-all duration-300 hover:shadow-lg',
        selected
          ? 'border-gold-500 shadow-gold/20'
          : 'border-gold-500/20 hover:border-gold-500/50'
      )}
    >
      <div className="flex items-start gap-4">
        <div className="relative">
          {expert.user.avatar ? (
            <img
              src={expert.user.avatar}
              alt={expert.user.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-gold-500/30"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-gold-500/20 flex items-center justify-center border-2 border-gold-500/30">
              <User className="w-10 h-10 text-gold-400" />
            </div>
          )}
          {expert.isVerified && (
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-gold-500 flex items-center justify-center">
              <BadgeCheck className="w-5 h-5 text-ink-900" />
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-semibold text-cream-100 truncate">
              {expert.user.name}
            </h3>
            {expert.isVerified && (
              <span className="px-2 py-0.5 bg-gold-500/20 text-gold-400 text-xs rounded-full">
                认证专家
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 mb-3 text-sm">
            <div className="flex items-center gap-1 text-gold-400">
              <Star className="w-4 h-4 fill-current" />
              <span>{Number(expert.rating).toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-1 text-cream-400">
              <Award className="w-4 h-4" />
              <span>{expert.appraisalCount} 次鉴定</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {expert.specialties.slice(0, 3).map((specialty) => (
              <span
                key={specialty}
                className="px-2 py-0.5 bg-ink-700 text-cream-300 text-xs rounded-md"
              >
                {specialty}
              </span>
            ))}
            {expert.specialties.length > 3 && (
              <span className="px-2 py-0.5 bg-ink-700 text-cream-400 text-xs rounded-md">
                +{expert.specialties.length - 3}
              </span>
            )}
          </div>

          <p className="text-cream-400 text-sm line-clamp-2 mb-4">
            {expert.bio}
          </p>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-cream-400 text-sm">鉴定费</span>
              <p className="text-xl font-bold text-gold-400">
                {formatPrice(expert.fee)}
              </p>
            </div>

            {showSelectButton && onSelect ? (
              <button
                onClick={() => onSelect(expert)}
                className={cn(
                  'px-6 py-2 rounded-lg font-medium transition-all',
                  selected
                    ? 'bg-gold-500 text-ink-900'
                    : 'bg-ink-700 text-cream-200 hover:bg-gold-500 hover:text-ink-900'
                )}
              >
                {selected ? '已选择' : '选择专家'}
              </button>
            ) : (
              <Link
                href={`/experts/${expert.id}`}
                className="px-4 py-2 bg-ink-700 text-cream-200 rounded-lg text-sm hover:bg-gold-500 hover:text-ink-900 transition-all"
              >
                查看详情
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
