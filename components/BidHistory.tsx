'use client';

import { Gavel, User, TrendingUp } from 'lucide-react';
import { formatPrice, formatDateTime } from '@/lib/utils';

interface Bid {
  id: string;
  amount: string;
  createdAt: string;
  user: {
    id: string;
    name: string;
    avatar?: string | null;
  };
}

interface BidHistoryProps {
  bids: Bid[];
  currentPrice: string;
}

export function BidHistory({ bids, currentPrice }: BidHistoryProps) {
  const sortedBids = [...bids].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="bg-ink-800/50 rounded-2xl border border-gold-500/10 overflow-hidden">
      <div className="p-6 border-b border-ink-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center">
              <Gavel className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-cream-100">
                出价记录
              </h3>
              <p className="text-ink-400 text-sm">
                共 {bids.length} 次出价
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-ink-400 text-sm">当前最高</p>
            <p className="text-2xl font-serif font-bold text-gold-400">
              {formatPrice(currentPrice)}
            </p>
          </div>
        </div>
      </div>

      {bids.length === 0 ? (
        <div className="p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-ink-700 flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-ink-500" />
          </div>
          <p className="text-ink-400">暂无出价记录</p>
          <p className="text-ink-500 text-sm mt-1">成为第一个出价者吧</p>
        </div>
      ) : (
        <div className="divide-y divide-ink-700 max-h-96 overflow-y-auto">
          {sortedBids.map((bid, index) => {
            const isLeading = index === 0;
            return (
              <div
                key={bid.id}
                className={`p-4 flex items-center gap-4 transition-colors ${
                  isLeading ? 'bg-gold-500/5' : 'hover:bg-ink-700/30'
                }`}
              >
                <div className="flex-shrink-0">
                  {isLeading ? (
                    <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center">
                      <span className="text-ink-900 font-bold text-sm">1</span>
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-ink-700 flex items-center justify-center">
                      <span className="text-ink-400 font-medium text-sm">
                        {index + 1}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex-shrink-0">
                  {bid.user.avatar ? (
                    <img
                      src={bid.user.avatar}
                      alt={bid.user.name}
                      className="w-10 h-10 rounded-full object-cover border border-gold-500/30"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center">
                      <User className="w-5 h-5 text-gold-400" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-cream-200 font-medium truncate">
                      {bid.user.name}
                    </p>
                    {isLeading && (
                      <span className="px-2 py-0.5 bg-gold-500/20 text-gold-400 text-xs font-medium rounded-full">
                        领先
                      </span>
                    )}
                  </div>
                  <p className="text-ink-500 text-sm">
                    {formatDateTime(bid.createdAt)}
                  </p>
                </div>

                <div className="text-right">
                  <p className={cn(
                    'font-bold',
                    isLeading ? 'text-gold-400 text-lg' : 'text-cream-200'
                  )}>
                    {formatPrice(bid.amount)}
                  </p>
                  {index > 0 && (
                    <p className="text-green-400 text-sm">
                      +{formatPrice(
                        parseFloat(bid.amount) - parseFloat(sortedBids[index - 1].amount)
                      )}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function cn(...inputs: (string | boolean | undefined | null)[]) {
  return inputs.filter(Boolean).join(' ');
}
