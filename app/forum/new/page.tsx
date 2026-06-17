'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Image as ImageIcon,
  Send,
  Sparkles,
  HelpCircle,
  Users,
  X,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { cn } from '@/lib/utils';

const postSchema = z.object({
  title: z.string().min(5, '标题至少5个字符').max(100, '标题最多100个字符'),
  content: z.string().min(10, '内容至少10个字符'),
  category: z.enum(['SHOW', 'ASK', 'SHARE'], {
    required_error: '请选择帖子分类',
  }),
});

type PostFormData = z.infer<typeof postSchema>;

const categories = [
  { key: 'SHOW', name: '晒宝', icon: Sparkles, color: 'border-gold-500', bgColor: 'bg-gold-500/20', textColor: 'text-gold-400' },
  { key: 'ASK', name: '求鉴定', icon: HelpCircle, color: 'border-blue-500', bgColor: 'bg-blue-500/20', textColor: 'text-blue-400' },
  { key: 'SHARE', name: '经验分享', icon: Users, color: 'border-green-500', bgColor: 'bg-green-500/20', textColor: 'text-green-400' },
];

export default function NewPostPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [images, setImages] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      category: undefined,
    },
  });

  const selectedCategory = watch('category');

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-cream-300 mb-4">请先登录后再发布帖子</p>
          <Link href="/login" className="btn-primary">
            去登录
          </Link>
        </div>
      </div>
    );
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result && images.length < 9) {
            setImages((prev) => [...prev, event.target!.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: PostFormData) => {
    try {
      setSubmitting(true);
      setError('');

      const res = await fetch('/api/forum', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          images,
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || '发布失败');
      }

      router.push(`/forum/${result.post.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : '发布失败，请稍后重试');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/forum"
          className="inline-flex items-center gap-2 text-ink-400 hover:text-gold-400 transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          返回社区首页
        </Link>

        <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6 md:p-8">
          <h1 className="text-2xl font-serif font-bold text-cream-100 mb-6">
            发布新帖
          </h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="label">选择分类</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {categories.map((category) => (
                  <button
                    key={category.key}
                    type="button"
                    onClick={() => setValue('category', category.key as any, { shouldValidate: true })}
                    className={cn(
                      'flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all',
                      selectedCategory === category.key
                        ? `${category.color} ${category.bgColor} shadow-lg`
                        : 'border-ink-600 bg-ink-700/30 hover:border-ink-500'
                    )}
                  >
                    <category.icon className={cn('w-6 h-6', selectedCategory === category.key ? category.textColor : 'text-ink-400')} />
                    <span className={cn('font-medium', selectedCategory === category.key ? category.textColor : 'text-cream-300')}>
                      {category.name}
                    </span>
                  </button>
                ))}
              </div>
              {errors.category && (
                <p className="text-cinnabar-400 text-sm mt-2">{errors.category.message}</p>
              )}
            </div>

            <div>
              <label className="label">帖子标题</label>
              <input
                type="text"
                {...register('title')}
                placeholder="请输入标题（5-100字）"
                className="input-field"
              />
              {errors.title && (
                <p className="text-cinnabar-400 text-sm mt-2">{errors.title.message}</p>
              )}
            </div>

            <div>
              <label className="label">帖子内容</label>
              <textarea
                {...register('content')}
                placeholder="请输入帖子内容（至少10字）"
                rows={8}
                className="input-field resize-none"
              />
              {errors.content && (
                <p className="text-cinnabar-400 text-sm mt-2">{errors.content.message}</p>
              )}
            </div>

            <div>
              <label className="label">上传图片（最多9张）</label>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {images.map((image, index) => (
                  <div key={index} className="relative aspect-square rounded-lg overflow-hidden group">
                    <img
                      src={image}
                      alt={`图片 ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 w-6 h-6 bg-cinnabar-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4 text-white" />
                    </button>
                  </div>
                ))}
                {images.length < 9 && (
                  <label className="aspect-square rounded-lg border-2 border-dashed border-ink-600 flex flex-col items-center justify-center cursor-pointer hover:border-gold-500/50 transition-colors bg-ink-700/30">
                    <ImageIcon className="w-8 h-8 text-ink-500 mb-1" />
                    <span className="text-xs text-ink-500">添加图片</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            {error && (
              <div className="p-4 bg-cinnabar-500/20 border border-cinnabar-500/50 rounded-lg">
                <p className="text-cinnabar-400 text-sm">{error}</p>
              </div>
            )}

            <div className="flex items-center justify-end gap-4 pt-4 border-t border-ink-700">
              <Link
                href="/forum"
                className="px-6 py-3 text-cream-300 hover:text-cream-100 transition-colors"
              >
                取消
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary inline-flex items-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="animate-spin w-4 h-4 border-2 border-ink-900 border-t-transparent rounded-full" />
                    发布中...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    发布帖子
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
