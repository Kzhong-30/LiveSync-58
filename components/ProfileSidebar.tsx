'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  User,
  Gem,
  SearchCheck,
  Store,
  Settings,
  Heart,
  MessageCircle,
  BookOpen,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProfileSidebarProps {
  user: {
    id: string;
    name: string;
    email: string;
    avatar?: string | null;
    role: string;
  };
}

const menuItems = [
  { href: '/profile', label: '个人资料', icon: User, exact: true },
  { href: '/profile/items', label: '我的藏品', icon: Gem },
  { href: '/profile/appraisals', label: '我的鉴定', icon: SearchCheck },
  { href: '/profile/transactions', label: '我的交易', icon: Store },
  { href: '/profile/favorites', label: '我的收藏', icon: Heart },
  { href: '/profile/posts', label: '我的帖子', icon: MessageCircle },
  { href: '/profile/articles', label: '阅读历史', icon: BookOpen },
  { href: '/profile/settings', label: '账户设置', icon: Settings },
];

export default function ProfileSidebar({ user }: ProfileSidebarProps) {
  const pathname = usePathname();

  return (
    <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6">
      <div className="text-center mb-6 pb-6 border-b border-ink-700">
        <div className="relative inline-block mb-3">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-gold-500/30 mx-auto"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gold-500/20 flex items-center justify-center border-4 border-gold-500/30 mx-auto">
              <User className="w-12 h-12 text-gold-400" />
            </div>
          )}
          <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-green-500 border-2 border-ink-800" />
        </div>
        <h3 className="text-xl font-serif font-bold text-cream-100 mb-1">
          {user.name}
        </h3>
        <p className="text-ink-400 text-sm mb-2">{user.email}</p>
        <span className={cn(
          'inline-block px-3 py-1 text-xs font-medium rounded-full',
          user.role === 'EXPERT'
            ? 'bg-gold-500/20 text-gold-400'
            : user.role === 'ADMIN'
            ? 'bg-cinnabar-500/20 text-cinnabar-400'
            : 'bg-ink-700 text-cream-400'
        )}>
          {user.role === 'EXPERT' ? '认证专家' : user.role === 'ADMIN' ? '管理员' : '普通用户'}
        </span>
      </div>

      <nav className="space-y-1">
        {menuItems.map((item) => {
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-gold-500/20 text-gold-400 border-l-2 border-gold-500'
                  : 'text-cream-300 hover:bg-ink-700 hover:text-cream-100'
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
