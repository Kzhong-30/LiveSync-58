'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Eye,
  Clock,
  User,
  Share2,
  Heart,
  Bookmark,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';
import { mockArticles } from '../../page';
import ArticleCard from '@/components/ArticleCard';
import { cn } from '@/lib/utils';

export default function ArticleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [article, setArticle] = useState<typeof mockArticles[0] | null>(null);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  useEffect(() => {
    const found = mockArticles.find((a) => a.id === params.id);
    if (found) {
      setArticle(found);
      setLikeCount(Math.floor(Math.random() * 500) + 50);
    } else {
      router.push('/wiki');
    }
  }, [params.id, router]);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  const relatedArticles = mockArticles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  const currentIndex = mockArticles.findIndex((a) => a.id === article.id);
  const prevArticle = currentIndex > 0 ? mockArticles[currentIndex - 1] : null;
  const nextArticle = currentIndex < mockArticles.length - 1 ? mockArticles[currentIndex + 1] : null;

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/wiki"
          className="inline-flex items-center gap-2 text-ink-400 hover:text-gold-400 transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          返回百科首页
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <article className="bg-ink-800/50 border border-gold-500/10 rounded-xl overflow-hidden">
              <div className="relative aspect-video">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block px-3 py-1 bg-gold-500/90 text-ink-900 text-sm font-medium rounded-full mb-3">
                    {article.category}
                  </span>
                  <h1 className="text-3xl md:text-4xl font-serif font-bold text-cream-100 leading-tight">
                    {article.title}
                  </h1>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-ink-700 mb-6">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      {article.author ? (
                        <>
                          <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center">
                            <User className="w-5 h-5 text-gold-400" />
                          </div>
                          <span className="text-cream-200">{article.author}</span>
                        </>
                      ) : (
                        <span className="text-ink-400">匿名作者</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-ink-400 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>{article.publishDate}</span>
                    </div>
                    <div className="flex items-center gap-1 text-ink-400 text-sm">
                      <Eye className="w-4 h-4" />
                      <span>{article.views} 阅读</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleLike}
                      className={cn(
                        'flex items-center gap-1.5 px-4 py-2 rounded-lg transition-all',
                        liked
                          ? 'bg-cinnabar-500/20 text-cinnabar-400'
                          : 'bg-ink-700 text-ink-400 hover:text-cinnabar-400'
                      )}
                    >
                      <Heart className={cn('w-4 h-4', liked && 'fill-current')} />
                      <span className="text-sm">{likeCount}</span>
                    </button>
                    <button
                      onClick={() => setBookmarked(!bookmarked)}
                      className={cn(
                        'flex items-center gap-1.5 px-4 py-2 rounded-lg transition-all',
                        bookmarked
                          ? 'bg-gold-500/20 text-gold-400'
                          : 'bg-ink-700 text-ink-400 hover:text-gold-400'
                      )}
                    >
                      <Bookmark className={cn('w-4 h-4', bookmarked && 'fill-current')} />
                      <span className="text-sm">{bookmarked ? '已收藏' : '收藏'}</span>
                    </button>
                    <button
                      className="p-2 bg-ink-700 text-ink-400 hover:text-cream-200 rounded-lg transition-colors"
                      title="分享"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="prose prose-invert max-w-none">
                  <div className="text-lg text-cream-200 leading-relaxed whitespace-pre-wrap">
                    {article.content.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="mb-4">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-ink-700">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    {prevArticle ? (
                      <Link
                        href={`/wiki/article/${prevArticle.id}`}
                        className="flex items-center gap-2 text-ink-400 hover:text-gold-400 transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                        <div>
                          <p className="text-xs text-ink-500">上一篇</p>
                          <p className="text-sm line-clamp-1">{prevArticle.title}</p>
                        </div>
                      </Link>
                    ) : (
                      <div />
                    )}
                    {nextArticle && (
                      <Link
                        href={`/wiki/article/${nextArticle.id}`}
                        className="flex items-center gap-2 text-ink-400 hover:text-gold-400 transition-colors text-right"
                      >
                        <div>
                          <p className="text-xs text-ink-500">下一篇</p>
                          <p className="text-sm line-clamp-1">{nextArticle.title}</p>
                        </div>
                        <ChevronRight className="w-5 h-5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div className="space-y-6">
            <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6">
              <h3 className="text-lg font-serif font-bold text-cream-100 mb-4">
                相关文章
              </h3>
              <div className="space-y-4">
                {relatedArticles.length > 0 ? (
                  relatedArticles.map((related) => (
                    <Link
                      key={related.id}
                      href={`/wiki/article/${related.id}`}
                      className="group block"
                    >
                      <div className="flex gap-3">
                        <div className="flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden">
                          <img
                            src={related.coverImage}
                            alt={related.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-cream-200 group-hover:text-gold-400 transition-colors line-clamp-2 mb-1">
                            {related.title}
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-ink-500">
                            <span className="text-gold-400">{related.category}</span>
                            <span>·</span>
                            <span>{related.views} 阅读</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p className="text-ink-400 text-sm text-center py-4">
                    暂无相关文章
                  </p>
                )}
              </div>
            </div>

            <div className="bg-gradient-to-br from-gold-500/10 to-ink-800 border border-gold-500/20 rounded-xl p-6">
              <h3 className="text-lg font-serif font-bold text-cream-100 mb-3">
                成为鉴定专家
              </h3>
              <p className="text-ink-400 text-sm mb-4">
                拥有专业鉴定知识？加入我们的专家团队，为藏友提供专业的鉴定服务。
              </p>
              <ul className="space-y-2 text-sm text-cream-300 mb-6">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  展示专业资质和经验
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  获取鉴定服务收入
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  提升行业知名度
                </li>
              </ul>
              <button className="btn-primary w-full text-center">
                申请成为专家
              </button>
            </div>

            <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6">
              <h3 className="text-lg font-serif font-bold text-cream-100 mb-4">
                热门标签
              </h3>
              <div className="flex flex-wrap gap-2">
                {['瓷器鉴定', '书画收藏', '玉器鉴赏', '青铜器', '古典家具', '古钱币', '文房四宝', '珠宝首饰', '佛像收藏', '紫砂茶壶'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-ink-700 text-cream-300 text-xs rounded-full hover:bg-gold-500/20 hover:text-gold-400 cursor-pointer transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
