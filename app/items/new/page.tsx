'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Loader2, Gem, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { ImageUpload } from '@/components/ImageUpload';
import { cn } from '@/lib/utils';

const itemSchema = z.object({
  name: z.string().min(1, '藏品名称不能为空').max(100, '藏品名称不能超过100个字符'),
  era: z.string().min(1, '请选择年代'),
  material: z.string().min(1, '请选择材质'),
  size: z.string().min(1, '尺寸不能为空'),
  origin: z.string().min(1, '来源不能为空'),
  description: z.string().min(10, '详细描述至少需要10个字符'),
  images: z.array(z.string()).min(1, '至少需要上传一张图片'),
  isForSale: z.boolean().default(false),
});

type FormData = z.infer<typeof itemSchema>;

const ERA_OPTIONS = [
  '商周秦汉',
  '魏晋南北朝',
  '隋唐',
  '宋辽金',
  '元',
  '明',
  '清',
  '民国',
  '近现代',
  '其他',
];

const MATERIAL_OPTIONS = [
  '瓷器',
  '玉器',
  '青铜器',
  '书画',
  '钱币',
  '家具',
  '杂项',
];

export default function NewItemPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm<FormData>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      name: '',
      era: '',
      material: '',
      size: '',
      origin: '',
      description: '',
      images: [],
      isForSale: false,
    },
  });

  const images = watch('images');

  const onSubmit = async (data: FormData) => {
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || '发布失败');
      }

      const item = await response.json();
      setSuccess(true);

      setTimeout(() => {
        router.push(`/items/${item.id}`);
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : '发布失败，请稍后重试');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-50" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <Link
              href="/items"
              className="inline-flex items-center gap-2 text-ink-400 hover:text-gold-400 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回藏品列表</span>
            </Link>

            <div className="text-center">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-gold-500/10 border border-gold-500/30 rounded-full mb-6">
                <Gem className="w-6 h-6 text-gold-400" />
                <span className="text-gold-400 font-medium">发布藏品</span>
              </div>
              <h1 className="text-4xl font-serif font-bold text-cream-100 mb-4">
                登记您的珍藏
              </h1>
              <p className="text-ink-400 max-w-xl mx-auto">
                详细填写藏品信息，让更多藏友欣赏您的珍藏，获得专业鉴定意见。
              </p>
            </div>
          </div>

          {success && (
            <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <div>
                <p className="font-medium">发布成功！</p>
                <p className="text-sm opacity-80">正在跳转到藏品详情页...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="bg-ink-800/50 border border-gold-500/10 rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-serif font-bold text-cream-100 mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold-500" />
                基本信息
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-cream-300 text-sm font-medium mb-2">
                    藏品名称 <span className="text-cinnabar-400">*</span>
                  </label>
                  <Controller
                    name="name"
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        type="text"
                        placeholder="例如：清代青花瓷瓶"
                        className={cn(
                          'w-full px-4 py-3 bg-ink-700 border rounded-xl text-cream-200 placeholder-ink-400 focus:outline-none transition-colors',
                          errors.name
                            ? 'border-red-500/50 focus:border-red-500'
                            : 'border-ink-600 focus:border-gold-500/50'
                        )}
                      />
                    )}
                  />
                  {errors.name && (
                    <p className="mt-2 text-red-400 text-sm flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-cream-300 text-sm font-medium mb-2">
                    年代 <span className="text-cinnabar-400">*</span>
                  </label>
                  <Controller
                    name="era"
                    control={control}
                    render={({ field }) => (
                      <select
                        {...field}
                        className={cn(
                          'w-full px-4 py-3 bg-ink-700 border rounded-xl text-cream-200 focus:outline-none transition-colors appearance-none',
                          errors.era
                            ? 'border-red-500/50 focus:border-red-500'
                            : 'border-ink-600 focus:border-gold-500/50'
                        )}
                      >
                        <option value="">请选择年代</option>
                        {ERA_OPTIONS.map((era) => (
                          <option key={era} value={era}>
                            {era}
                          </option>
                        ))}
                      </select>
                    )}
                  />
                  {errors.era && (
                    <p className="mt-2 text-red-400 text-sm flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.era.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-cream-300 text-sm font-medium mb-2">
                    材质 <span className="text-cinnabar-400">*</span>
                  </label>
                  <Controller
                    name="material"
                    control={control}
                    render={({ field }) => (
                      <select
                        {...field}
                        className={cn(
                          'w-full px-4 py-3 bg-ink-700 border rounded-xl text-cream-200 focus:outline-none transition-colors appearance-none',
                          errors.material
                            ? 'border-red-500/50 focus:border-red-500'
                            : 'border-ink-600 focus:border-gold-500/50'
                        )}
                      >
                        <option value="">请选择材质</option>
                        {MATERIAL_OPTIONS.map((material) => (
                          <option key={material} value={material}>
                            {material}
                          </option>
                        ))}
                      </select>
                    )}
                  />
                  {errors.material && (
                    <p className="mt-2 text-red-400 text-sm flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.material.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-cream-300 text-sm font-medium mb-2">
                    尺寸 <span className="text-cinnabar-400">*</span>
                  </label>
                  <Controller
                    name="size"
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        type="text"
                        placeholder="例如：高35cm 口径12cm"
                        className={cn(
                          'w-full px-4 py-3 bg-ink-700 border rounded-xl text-cream-200 placeholder-ink-400 focus:outline-none transition-colors',
                          errors.size
                            ? 'border-red-500/50 focus:border-red-500'
                            : 'border-ink-600 focus:border-gold-500/50'
                        )}
                      />
                    )}
                  />
                  {errors.size && (
                    <p className="mt-2 text-red-400 text-sm flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.size.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-cream-300 text-sm font-medium mb-2">
                    来源 <span className="text-cinnabar-400">*</span>
                  </label>
                  <Controller
                    name="origin"
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        type="text"
                        placeholder="例如：家传、拍卖行购入"
                        className={cn(
                          'w-full px-4 py-3 bg-ink-700 border rounded-xl text-cream-200 placeholder-ink-400 focus:outline-none transition-colors',
                          errors.origin
                            ? 'border-red-500/50 focus:border-red-500'
                            : 'border-ink-600 focus:border-gold-500/50'
                        )}
                      />
                    )}
                  />
                  {errors.origin && (
                    <p className="mt-2 text-red-400 text-sm flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.origin.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-ink-800/50 border border-gold-500/10 rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-serif font-bold text-cream-100 mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold-500" />
                详细描述
              </h2>

              <div>
                <label className="block text-cream-300 text-sm font-medium mb-2">
                  藏品描述 <span className="text-cinnabar-400">*</span>
                </label>
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <textarea
                      {...field}
                      rows={6}
                      placeholder="请详细描述藏品的特征、历史、工艺等信息..."
                      className={cn(
                        'w-full px-4 py-3 bg-ink-700 border rounded-xl text-cream-200 placeholder-ink-400 focus:outline-none transition-colors resize-none',
                        errors.description
                          ? 'border-red-500/50 focus:border-red-500'
                          : 'border-ink-600 focus:border-gold-500/50'
                      )}
                    />
                  )}
                />
                <p className="mt-2 text-ink-500 text-xs">
                  至少需要 10 个字符，请尽量详细描述以便获得更准确的鉴定意见
                </p>
                {errors.description && (
                  <p className="mt-2 text-red-400 text-sm flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.description.message}
                  </p>
                )}
              </div>
            </div>

            <div className="bg-ink-800/50 border border-gold-500/10 rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-serif font-bold text-cream-100 mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold-500" />
                图片上传
              </h2>

              <div>
                <label className="block text-cream-300 text-sm font-medium mb-4">
                  藏品图片 <span className="text-cinnabar-400">*</span>
                </label>
                <Controller
                  name="images"
                  control={control}
                  render={({ field }) => (
                    <ImageUpload
                      value={field.value}
                      onChange={(urls) => setValue('images', urls, { shouldValidate: true })}
                      maxFiles={9}
                      disabled={isSubmitting}
                    />
                  )}
                />
                {errors.images && (
                  <p className="mt-3 text-red-400 text-sm flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.images.message}
                  </p>
                )}
              </div>
            </div>

            <div className="bg-ink-800/50 border border-gold-500/10 rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-serif font-bold text-cream-100 mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold-500" />
                交易设置
              </h2>

              <div>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <Controller
                    name="isForSale"
                    control={control}
                    render={({ field }) => (
                      <input
                        type="checkbox"
                        checked={field.value}
                        onChange={field.onChange}
                        disabled={isSubmitting}
                        className="mt-1 w-5 h-5 rounded border-ink-600 bg-ink-700 text-gold-500 focus:ring-gold-500/50 focus:ring-offset-0"
                      />
                    )}
                  />
                  <div>
                    <span className="text-cream-200 font-medium group-hover:text-gold-400 transition-colors">
                      出售此藏品
                    </span>
                    <p className="text-ink-400 text-sm mt-1">
                      勾选后将在交易市场展示，您可以在藏品详情页设置具体的交易方式和价格
                    </p>
                  </div>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-4">
              <Link
                href="/items"
                className="px-6 py-3 text-cream-300 hover:text-cream-100 transition-colors"
              >
                取消
              </Link>
              <button
                type="submit"
                disabled={isSubmitting || images.length === 0}
                className="flex items-center gap-2 px-8 py-3 bg-gold-gradient text-ink-900 font-bold rounded-xl hover:shadow-gold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>发布中...</span>
                  </>
                ) : (
                  <span>发布藏品</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
