import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number | string | null | undefined): string {
  if (!price) return '¥0';
  const num = typeof price === 'string' ? parseFloat(price) : price;
  return `¥${num.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatDate(date: Date | string | null | undefined): string {
  if (!date) return '';
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateTime(date: Date | string | null | undefined): string {
  if (!date) return '';
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getStatusText(status: string): string {
  const statusMap: Record<string, string> = {
    PENDING: '待支付',
    PAID: '已支付',
    IN_PROGRESS: '鉴定中',
    COMPLETED: '已完成',
    REJECTED: '已拒绝',
    LISTED: '上架中',
    SOLD: '已成交',
    EXPIRED: '已过期',
    CANCELLED: '已取消',
  };
  return statusMap[status] || status;
}

export function getStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    PENDING: 'bg-yellow-500/20 text-yellow-400',
    PAID: 'bg-blue-500/20 text-blue-400',
    IN_PROGRESS: 'bg-purple-500/20 text-purple-400',
    COMPLETED: 'bg-green-500/20 text-green-400',
    REJECTED: 'bg-red-500/20 text-red-400',
    LISTED: 'bg-green-500/20 text-green-400',
    SOLD: 'bg-gold-500/20 text-gold-400',
    EXPIRED: 'bg-gray-500/20 text-gray-400',
    CANCELLED: 'bg-red-500/20 text-red-400',
  };
  return colorMap[status] || 'bg-gray-500/20 text-gray-400';
}

export function getCategoryText(category: string): string {
  const categoryMap: Record<string, string> = {
    SHOW: '晒宝',
    ASK: '求鉴定',
    SHARE: '经验分享',
  };
  return categoryMap[category] || category;
}

export function getCategoryColor(category: string): string {
  const colorMap: Record<string, string> = {
    SHOW: 'bg-gold-500/20 text-gold-400',
    ASK: 'bg-blue-500/20 text-blue-400',
    SHARE: 'bg-green-500/20 text-green-400',
  };
  return colorMap[category] || 'bg-gray-500/20 text-gray-400';
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}
