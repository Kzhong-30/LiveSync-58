'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Gem,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  AlertCircle,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('请输入用户名');
      return false;
    }
    if (formData.name.length < 2 || formData.name.length > 20) {
      setError('用户名长度应在2-20个字符之间');
      return false;
    }
    if (!formData.email.trim()) {
      setError('请输入邮箱地址');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('请输入有效的邮箱地址');
      return false;
    }
    if (formData.phone && !/^1[3-9]\d{9}$/.test(formData.phone)) {
      setError('请输入有效的手机号码');
      return false;
    }
    if (!formData.password) {
      setError('请输入密码');
      return false;
    }
    if (formData.password.length < 8) {
      setError('密码长度不能少于8个字符');
      return false;
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      setError('密码需要包含大小写字母和数字');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('两次输入的密码不一致');
      return false;
    }
    if (!agreeTerms) {
      setError('请阅读并同意用户协议和隐私政策');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    if (!validateForm()) {
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || undefined,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '注册失败');
      }

      setSuccess('注册成功！正在跳转到登录页面...');
      setIsLoading(false);

      setTimeout(() => {
        router.push('/login?registered=true');
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : '注册失败，请稍后重试');
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) {
      setError('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="relative w-full max-w-md">
        <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
              <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold group-hover:shadow-gold-hover transition-shadow">
                <Gem className="w-7 h-7 text-ink-900" />
              </div>
            </Link>
            <h1 className="text-3xl font-serif font-bold text-cream-100 mb-2">
              创建账号
            </h1>
            <p className="text-cream-400">
              加入鉴宝阁，与百万藏友共探收藏之美
            </p>
          </div>

          <div className="card p-8">
            {error && (
              <div className="mb-6 p-4 bg-cinnabar-500/10 border border-cinnabar-500/30 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-cinnabar-400 flex-shrink-0 mt-0.5" />
                <span className="text-cinnabar-300 text-sm">{error}</span>
              </div>
            )}

            {success && (
              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-green-300 text-sm">{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="label">
                  用户名 <span className="text-cinnabar-400">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="请输入用户名（2-20个字符）"
                    className="input-field pl-10"
                    required
                    autoComplete="username"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="label">
                  邮箱地址 <span className="text-cinnabar-400">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="请输入您的邮箱"
                    className="input-field pl-10"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="label">
                  手机号码 <span className="text-cream-400 text-xs font-normal">（选填）</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="请输入您的手机号码"
                    className="input-field pl-10"
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="label">
                  设置密码 <span className="text-cinnabar-400">*</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="至少8位，包含大小写字母和数字"
                    className="input-field pl-10 pr-10"
                    required
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-cream-300 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <p className="mt-1 text-xs text-ink-400">
                  密码需包含大小写字母和数字，长度不少于8位
                </p>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="label">
                  确认密码 <span className="text-cinnabar-400">*</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="请再次输入密码"
                    className="input-field pl-10 pr-10"
                    required
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-cream-300 transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-ink-500 bg-ink-700 text-gold-500 focus:ring-gold-500/50"
                  />
                  <span className="text-sm text-cream-400 leading-relaxed">
                    我已阅读并同意{' '}
                    <Link href="#" className="text-gold-400 hover:text-gold-300 transition-colors">
                      《用户协议》
                    </Link>{' '}
                    和{' '}
                    <Link href="#" className="text-gold-400 hover:text-gold-300 transition-colors">
                      《隐私政策》
                    </Link>
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading || !!success}
                className={cn(
                  'btn-primary w-full flex items-center justify-center gap-2',
                  (isLoading || !!success) && 'opacity-70 cursor-not-allowed'
                )}
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-ink-900/30 border-t-ink-900 rounded-full animate-spin" />
                    注册中...
                  </>
                ) : (
                  <>
                    立即注册
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gold-500/20" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-ink-600/50 text-cream-400">或</span>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                className="w-full px-6 py-3 bg-green-500/10 border border-green-500/30 text-green-400 font-medium rounded-md hover:bg-green-500/20 transition-all flex items-center justify-center gap-2"
              >
                <span className="text-lg">微</span>
                微信一键注册
              </button>
            </div>

            <p className="text-center text-cream-400 mt-8">
              已有账号？{' '}
              <Link
                href="/login"
                className="text-gold-400 hover:text-gold-300 font-medium transition-colors"
              >
                立即登录
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
