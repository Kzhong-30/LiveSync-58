'use client';

import { useState, useEffect } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AuctionTimerProps {
  endTime: Date | string;
  compact?: boolean;
  onEnd?: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function calculateTimeLeft(endTime: Date | string): TimeLeft {
  const end = typeof endTime === 'string' ? new Date(endTime) : endTime;
  const now = new Date();
  const difference = end.getTime() - now.getTime();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, expired: false };
}

export function AuctionTimer({ endTime, compact = false, onEnd }: AuctionTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(endTime));

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft(endTime);
      setTimeLeft(newTimeLeft);

      if (newTimeLeft.expired) {
        clearInterval(timer);
        onEnd?.();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime, onEnd]);

  const isUrgent = timeLeft.days === 0 && timeLeft.hours < 1;

  if (timeLeft.expired) {
    return (
      <div className={cn(
        'flex items-center gap-2 px-4 py-2 rounded-lg',
        compact ? 'bg-ink-900/80 backdrop-blur-sm' : 'bg-ink-800/50',
        'border border-red-500/30'
      )}>
        <AlertTriangle className="w-4 h-4 text-red-400" />
        <span className="text-red-400 font-medium">拍卖已结束</span>
      </div>
    );
  }

  if (compact) {
    return (
      <div className={cn(
        'flex items-center gap-2 px-3 py-2 rounded-lg',
        isUrgent
          ? 'bg-cinnabar-500/80 backdrop-blur-sm animate-pulse-gold'
          : 'bg-ink-900/80 backdrop-blur-sm'
      )}>
        <Clock className={cn('w-4 h-4', isUrgent ? 'text-white' : 'text-gold-400')} />
        <span className={cn('text-sm font-medium', isUrgent ? 'text-white' : 'text-gold-400')}>
          {timeLeft.days > 0 && `${timeLeft.days}天 `}
          {String(timeLeft.hours).padStart(2, '0')}:
          {String(timeLeft.minutes).padStart(2, '0')}:
          {String(timeLeft.seconds).padStart(2, '0')}
        </span>
      </div>
    );
  }

  return (
    <div className={cn(
      'p-6 rounded-2xl border',
      isUrgent
        ? 'bg-gradient-to-r from-cinnabar-500/20 to-ink-800/50 border-cinnabar-500/50'
        : 'bg-gradient-to-r from-gold-500/10 to-ink-800/50 border-gold-500/20'
    )}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className={cn('w-5 h-5', isUrgent ? 'text-cinnabar-400' : 'text-gold-400')} />
          <span className={cn('font-medium', isUrgent ? 'text-cinnabar-400' : 'text-gold-400')}>
            {isUrgent ? '即将结束' : '拍卖倒计时'}
          </span>
        </div>
        {isUrgent && (
          <span className="px-2 py-1 bg-cinnabar-500 text-white text-xs font-bold rounded animate-pulse">
            热拍中
          </span>
        )}
      </div>

      <div className="grid grid-cols-4 gap-3">
        {[
          { value: timeLeft.days, label: '天' },
          { value: timeLeft.hours, label: '时' },
          { value: timeLeft.minutes, label: '分' },
          { value: timeLeft.seconds, label: '秒' },
        ].map((unit, index) => (
          <div
            key={index}
            className={cn(
              'text-center p-3 rounded-xl',
              isUrgent ? 'bg-cinnabar-500/20' : 'bg-gold-500/10'
            )}
          >
            <div className={cn(
              'text-3xl font-serif font-bold mb-1',
              isUrgent ? 'text-cinnabar-400' : 'text-gold-400'
            )}>
              {String(unit.value).padStart(2, '0')}
            </div>
            <div className="text-ink-400 text-sm">{unit.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
