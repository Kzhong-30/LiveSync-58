'use client';

import Link from 'next/link';
import { Calendar, Ruler, MapPin, User, Tag, Gavel, Clock, CheckCircle } from 'lucide-react';
import { cn, formatDate, formatPrice, getStatusColor, getStatusText } from '@/lib/utils';
import { AuctionTimer } from './AuctionTimer';

interface TransactionCardProps {
  transaction: {
    id: string;
    type: string;
    price: string;
    currentBid?: string | null;
    endTime?: string | null;
    status: string;
    createdAt: string;
    item: {
      id: string;
      name: string;
      era: string;
      material: string;
      size: string;
      origin: string;
      description: string;
      images: string[];
      appraisal?: {
        id: string;
        status: string;
        authenticity?: boolean | null;
        valueEstimate?: string | null;
      } | null;
    };
    seller: {
      id: string;
      name: string;
      avatar?: string | null;
    };
    bids?: Array<{
      id: string;
      amount: string;
      user: {
        id: string;
        name: string;
      };
    }>;
  };
}

export function TransactionCard({ transaction }: TransactionCardProps) {
  const mainImage = transaction.item.images[0];
  const isAuction = transaction.type === 'AUCTION';
  const currentPrice = isAuction
    ? transaction.currentBid || transaction.price
    : transaction.price;
  const bidCount = transaction.bids?.length || 0;

  return (
    <Link
      href={`/market/${transaction.id}`}
      className="group relative bg-ink-800/50 rounded-2xl overflow-hidden border border-gold-500/10 hover:border-gold-500/30 transition-all duration-500 hover:shadow-gold-hover"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={mainImage}
          alt={transaction.item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent opacity-80" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className={cn(
            'px-2.5 py-1 text-xs font-medium rounded-full flex items-center gap-1',
            isAuction
              ? 'bg-cinnabar-500/90 text-white'
              : 'bg-green-500/90 text-white'
          )}>
            {isAuction ? (
              <><Gavel className="w-3 h-3" /> 拍卖</>
            ) : (
              <><Tag className="w-3 h-3" /> 一口价</>
            )}
          </span>
          <span className={cn(
            'px-2.5 py-1 text-xs font-medium rounded-full',
            getStatusColor(transaction.status)
          )}>
            {getStatusText(transaction.status)}
          </span>
        </div>

        <div className="absolute top-3 right-3 px-3 py-1.5 bg-gold-gradient text-ink-900 text-sm font-bold rounded-lg shadow-gold">
          {isAuction ? '当前' : '售价'}：{formatPrice(currentPrice)}
        </div>

        {isAuction && transaction.endTime && transaction.status === 'LISTED' && (
          <div className="absolute bottom-3 left-3 right-3">
            <AuctionTimer endTime={transaction.endTime} compact />
          </div>
        )}

        {transaction.item.appraisal?.status === 'COMPLETED' && (
          <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-ink-900/80 backdrop-blur-sm text-green-400 text-sm font-medium rounded-lg border border-green-500/30 flex items-center gap-1">
            <CheckCircle className="w-4 h-4" />
            已鉴定
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-serif font-bold text-cream-100 mb-3 group-hover:text-gold-400 transition-colors line-clamp-1">
          {transaction.item.name}
        </h3>

        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="flex items-center gap-1.5 text-ink-400 text-sm">
            <Calendar className="w-4 h-4 text-gold-500/70" />
            <span className="truncate">{transaction.item.era}</span>
          </div>
          <div className="flex items-center gap-1.5 text-ink-400 text-sm">
            <Ruler className="w-4 h-4 text-gold-500/70" />
            <span className="truncate">{transaction.item.material}</span>
          </div>
          <div className="flex items-center gap-1.5 text-ink-400 text-sm">
            <MapPin className="w-4 h-4 text-gold-500/70" />
            <span className="truncate">{transaction.item.origin}</span>
          </div>
          <div className="flex items-center gap-1.5 text-ink-400 text-sm">
            <span className="text-gold-500/70 font-medium">尺</span>
            <span className="truncate">{transaction.item.size}</span>
          </div>
        </div>

        {isAuction && (
          <div className="flex items-center justify-between mb-4 px-3 py-2 bg-ink-700/50 rounded-lg">
            <div className="flex items-center gap-1.5 text-ink-400 text-sm">
              <Gavel className="w-4 h-4 text-gold-500/70" />
              <span>{bidCount} 次出价</span>
            </div>
            {bidCount > 0 && transaction.bids?.[0] && (
              <span className="text-gold-400 text-sm font-medium">
                最高：{transaction.bids[0].user.name}
              </span>
            )}
          </div>
        )}

        <p className="text-ink-400 text-sm line-clamp-2 mb-4">
          {transaction.item.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-ink-700">
          <div className="flex items-center gap-2">
            {transaction.seller.avatar ? (
              <img
                src={transaction.seller.avatar}
                alt={transaction.seller.name}
                className="w-6 h-6 rounded-full object-cover border border-gold-500/30"
              />
            ) : (
              <div className="w-6 h-6 rounded-full bg-gold-500/20 flex items-center justify-center">
                <User className="w-3 h-3 text-gold-400" />
              </div>
            )}
            <span className="text-ink-400 text-sm truncate">
              {transaction.seller.name}
            </span>
          </div>
          <span className="text-ink-500 text-xs flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDate(transaction.createdAt)}
          </span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </div>
    </Link>
  );
}
