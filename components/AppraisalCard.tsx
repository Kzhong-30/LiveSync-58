'use client';

import Link from 'next/link';
import { Calendar, User, SearchCheck, Clock } from 'lucide-react';
import { cn, formatPrice, formatDateTime, getStatusText, getStatusColor } from '@/lib/utils';

interface Appraisal {
  id: string;
  status: string;
  description: string;
  fee: number;
  paymentId?: string;
  completedAt?: string | Date;
  createdAt: string | Date;
  updatedAt: string | Date;
  authenticity?: boolean;
  eraEstimate?: string;
  valueEstimate?: number;
  opinion?: string;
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

interface AppraisalCardProps {
  appraisal: Appraisal;
  showActions?: boolean;
  onPay?: (id: string) => void;
  onStart?: (id: string) => void;
  onComplete?: (id: string) => void;
}

export default function AppraisalCard({
  appraisal,
  showActions = true,
  onPay,
  onStart,
  onComplete,
}: AppraisalCardProps) {
  const coverImage = appraisal.images?.[0] || appraisal.item?.images?.[0];

  return (
    <div className="bg-ink-800/50 border border-gold-500/20 rounded-xl overflow-hidden hover:border-gold-500/50 transition-all duration-300">
      <div className="flex">
        <div className="w-40 h-40 flex-shrink-0 relative bg-ink-700">
          {coverImage ? (
            <img
              src={coverImage}
              alt={appraisal.item?.name || '鉴定藏品'}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <SearchCheck className="w-12 h-12 text-ink-600" />
            </div>
          )}
          <div
            className={cn(
              'absolute top-2 left-2 px-2 py-1 rounded text-xs font-medium',
              getStatusColor(appraisal.status)
            )}
          >
            {getStatusText(appraisal.status)}
          </div>
        </div>

        <div className="flex-1 p-4 flex flex-col">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-cream-100 mb-2 line-clamp-1">
              {appraisal.item?.name || '待命名藏品'}
            </h3>
            <p className="text-cream-400 text-sm mb-3 line-clamp-2">
              {appraisal.description}
            </p>

            <div className="grid grid-cols-2 gap-2 text-sm mb-3">
              <div className="flex items-center gap-2 text-cream-400">
                <User className="w-4 h-4 text-gold-400" />
                <span className="truncate">
                  {appraisal.expert?.user.name || '待定专家'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-cream-400">
                <Calendar className="w-4 h-4 text-gold-400" />
                <span>{formatDateTime(appraisal.createdAt)}</span>
              </div>
              <div className="flex items-center gap-2 text-cream-400">
                <Clock className="w-4 h-4 text-gold-400" />
                <span>鉴定费: {formatPrice(appraisal.fee)}</span>
              </div>
              {appraisal.valueEstimate && (
                <div className="flex items-center gap-2 text-gold-400">
                  <span>估价: {formatPrice(appraisal.valueEstimate)}</span>
                </div>
              )}
            </div>
          </div>

          {showActions && (
            <div className="flex items-center gap-3 pt-3 border-t border-ink-700">
              <Link
                href={`/appraisal/${appraisal.id}`}
                className="px-4 py-2 bg-ink-700 text-cream-200 rounded-lg text-sm hover:bg-ink-600 transition-colors"
              >
                查看详情
              </Link>

              {appraisal.status === 'PENDING' && onPay && (
                <button
                  onClick={() => onPay(appraisal.id)}
                  className="px-4 py-2 bg-gold-gradient text-ink-900 font-medium rounded-lg text-sm hover:shadow-gold transition-all"
                >
                  立即支付
                </button>
              )}

              {appraisal.status === 'PAID' && onStart && (
                <button
                  onClick={() => onStart(appraisal.id)}
                  className="px-4 py-2 bg-blue-500 text-white font-medium rounded-lg text-sm hover:bg-blue-600 transition-colors"
                >
                  开始鉴定
                </button>
              )}

              {appraisal.status === 'IN_PROGRESS' && onComplete && (
                <button
                  onClick={() => onComplete(appraisal.id)}
                  className="px-4 py-2 bg-green-500 text-white font-medium rounded-lg text-sm hover:bg-green-600 transition-colors"
                >
                  完成鉴定
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
