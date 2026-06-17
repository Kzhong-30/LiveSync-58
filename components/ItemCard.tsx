'use client';

import Link from 'next/link';
import { Calendar, Ruler, MapPin, User, CheckCircle, XCircle, Clock, Tag } from 'lucide-react';
import { cn, formatDate, formatPrice, getStatusColor, getStatusText } from '@/lib/utils';

interface ItemCardProps {
  item: {
    id: string;
    name: string;
    era: string;
    material: string;
    size: string;
    origin: string;
    description: string;
    images: string[];
    ownerId: string;
    isForSale: boolean;
    createdAt: string;
    owner?: {
      id: string;
      name: string;
      avatar?: string | null;
    };
    appraisal?: {
      id: string;
      status: string;
      authenticity?: boolean | null;
      valueEstimate?: string | null;
    } | null;
    transaction?: {
      id: string;
      type: string;
      price: string;
      status: string;
    } | null;
  };
}

export function ItemCard({ item }: ItemCardProps) {
  const mainImage = item.images[0];

  return (
    <Link
      href={`/items/${item.id}`}
      className="group relative bg-ink-800/50 rounded-2xl overflow-hidden border border-gold-500/10 hover:border-gold-500/30 transition-all duration-500 hover:shadow-gold-hover"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={mainImage}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent opacity-80" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {item.isForSale && (
            <span className="px-2.5 py-1 bg-cinnabar-500/90 text-white text-xs font-medium rounded-full flex items-center gap-1">
              <Tag className="w-3 h-3" />
              在售
            </span>
          )}
          {item.appraisal && (
            <span className={cn(
              'px-2.5 py-1 text-xs font-medium rounded-full flex items-center gap-1',
              getStatusColor(item.appraisal.status)
            )}>
              {item.appraisal.status === 'COMPLETED' && (
                item.appraisal.authenticity ? (
                  <CheckCircle className="w-3 h-3" />
                ) : (
                  <XCircle className="w-3 h-3" />
                )
              )}
              {item.appraisal.status === 'IN_PROGRESS' && (
                <Clock className="w-3 h-3" />
              )}
              {getStatusText(item.appraisal.status)}
            </span>
          )}
        </div>

        {item.transaction && (
          <div className="absolute top-3 right-3 px-3 py-1.5 bg-gold-gradient text-ink-900 text-sm font-bold rounded-lg shadow-gold">
            {item.transaction.type === 'AUCTION' ? '起拍' : '售价'}：{formatPrice(item.transaction.price)}
          </div>
        )}

        {item.appraisal?.valueEstimate && item.appraisal.status === 'COMPLETED' && (
          <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-ink-900/80 backdrop-blur-sm text-gold-400 text-sm font-medium rounded-lg border border-gold-500/30">
            估值：{formatPrice(item.appraisal.valueEstimate)}
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-serif font-bold text-cream-100 mb-3 group-hover:text-gold-400 transition-colors line-clamp-1">
          {item.name}
        </h3>

        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="flex items-center gap-1.5 text-ink-400 text-sm">
            <Calendar className="w-4 h-4 text-gold-500/70" />
            <span className="truncate">{item.era}</span>
          </div>
          <div className="flex items-center gap-1.5 text-ink-400 text-sm">
            <Ruler className="w-4 h-4 text-gold-500/70" />
            <span className="truncate">{item.material}</span>
          </div>
          <div className="flex items-center gap-1.5 text-ink-400 text-sm">
            <MapPin className="w-4 h-4 text-gold-500/70" />
            <span className="truncate">{item.origin}</span>
          </div>
          <div className="flex items-center gap-1.5 text-ink-400 text-sm">
            <span className="text-gold-500/70 font-medium">尺</span>
            <span className="truncate">{item.size}</span>
          </div>
        </div>

        <p className="text-ink-400 text-sm line-clamp-2 mb-4">
          {item.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-ink-700">
          <div className="flex items-center gap-2">
            {item.owner?.avatar ? (
              <img
                src={item.owner.avatar}
                alt={item.owner.name}
                className="w-6 h-6 rounded-full object-cover border border-gold-500/30"
              />
            ) : (
              <div className="w-6 h-6 rounded-full bg-gold-500/20 flex items-center justify-center">
                <User className="w-3 h-3 text-gold-400" />
              </div>
            )}
            <span className="text-ink-400 text-sm truncate">
              {item.owner?.name || '匿名藏家'}
            </span>
          </div>
          <span className="text-ink-500 text-xs">
            {formatDate(item.createdAt)}
          </span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </div>
    </Link>
  );
}
