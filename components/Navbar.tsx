'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import {
  Search,
  User,
  LogOut,
  Menu,
  X,
  Gem,
  SearchCheck,
  Store,
  Users,
  BookOpen,
  MessageCircle,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/items', label: '藏品库', icon: Gem },
    { href: '/appraisal', label: '鉴定中心', icon: SearchCheck },
    { href: '/market', label: '交易市场', icon: Store },
    { href: '/experts', label: '专家库', icon: Users },
    { href: '/wiki', label: '知识百科', icon: BookOpen },
    { href: '/forum', label: '社区交流', icon: MessageCircle },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-ink-800/95 backdrop-blur-md border-b border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold">
                <Gem className="w-6 h-6 text-ink-900" />
              </div>
              <span className="text-xl font-serif font-bold text-gold-400 group-hover:text-gold-300 transition-colors">
                鉴宝阁
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-1.5 text-cream-300 hover:text-gold-400 transition-colors text-sm font-medium"
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
                <input
                  type="text"
                  placeholder="搜索藏品、专家..."
                  className="pl-10 pr-4 py-2 bg-ink-700 border border-ink-600 rounded-md text-sm text-cream-200 placeholder-ink-400 focus:outline-none focus:border-gold-500/50 w-56 transition-colors"
                />
              </div>
            </div>

            {session ? (
              <div className="flex items-center gap-3">
                <Link
                  href="/profile"
                  className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-ink-700 transition-colors"
                >
                  {session.user.avatar ? (
                    <img
                      src={session.user.avatar}
                      alt={session.user.name}
                      className="w-8 h-8 rounded-full object-cover border-2 border-gold-500/50"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center">
                      <User className="w-4 h-4 text-gold-400" />
                    </div>
                  )}
                  <span className="hidden sm:inline text-sm text-cream-200">
                    {session.user.name}
                  </span>
                </Link>
                <button
                  onClick={() => signOut()}
                  className="p-2 rounded-md hover:bg-ink-700 transition-colors text-cream-400 hover:text-cream-200"
                  title="退出登录"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm text-cream-300 hover:text-gold-400 transition-colors"
                >
                  登录
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 text-sm bg-gold-gradient text-ink-900 font-medium rounded-md hover:shadow-gold transition-all"
                >
                  注册
                </Link>
              </div>
            )}

            <button
              className="md:hidden p-2 text-cream-400 hover:text-cream-200"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div
          className={cn(
            'md:hidden overflow-hidden transition-all duration-300',
            mobileMenuOpen ? 'max-h-96 pb-4' : 'max-h-0'
          )}
        >
          <div className="flex flex-col gap-1 pt-2 border-t border-ink-700">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-3 py-3 rounded-md text-cream-300 hover:bg-ink-700 hover:text-gold-400 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
