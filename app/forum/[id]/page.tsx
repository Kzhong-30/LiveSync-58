'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import {
  ArrowLeft,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Send,
  User,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import CommentItem from '@/components/CommentItem';
import { formatDateTime, getCategoryColor, getCategoryText } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  author: {
    id: string;
    name: string;
    avatar?: string | null;
  };
}

interface Post {
  id: string;
  title: string;
  content: string;
  images: string[];
  category: string;
  views: number;
  likes: number;
  createdAt: string;
  author: {
    id: string;
    name: string;
    avatar?: string | null;
  };
  comments: Comment[];
  _count: {
    comments: number;
    postLikes: number;
  };
}

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [commentError, setCommentError] = useState('');

  useEffect(() => {
    fetchPost();
  }, [params.id]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/forum/${params.id}`);
      if (!res.ok) {
        throw new Error('帖子不存在');
      }
      const data = await res.json();
      setPost(data.post);
      setLikeCount(data.post.likes);
    } catch (error) {
      console.error('获取帖子详情失败:', error);
      router.push('/forum');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!session) {
      router.push('/login');
      return;
    }

    try {
      const res = await fetch(`/api/forum/${params.id}/like`, {
        method: 'POST',
      });
      const data = await res.json();
      setLiked(data.liked);
      setLikeCount(data.likes);
    } catch (error) {
      console.error('点赞失败:', error);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) {
      router.push('/login');
      return;
    }

    if (!comment.trim()) {
      setCommentError('请输入评论内容');
      return;
    }

    try {
      setSubmittingComment(true);
      setCommentError('');

      const res = await fetch(`/api/forum/${params.id}/comment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content: comment }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || '评论失败');
      }

      setPost((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          comments: [data.comment, ...prev.comments],
          _count: {
            ...prev._count,
            comments: prev._count.comments + 1,
          },
        };
      });

      setComment('');
    } catch (err) {
      setCommentError(err instanceof Error ? err.message : '评论失败，请稍后重试');
    } finally {
      setSubmittingComment(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-6 bg-ink-800 rounded w-24 mb-8" />
            <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6">
              <div className="h-6 bg-ink-700 rounded w-3/4 mb-4" />
              <div className="h-4 bg-ink-700 rounded w-full mb-2" />
              <div className="h-4 bg-ink-700 rounded w-full mb-2" />
              <div className="h-4 bg-ink-700 rounded w-2/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return null;
  }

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

        <article className="bg-ink-800/50 border border-gold-500/10 rounded-xl overflow-hidden mb-6">
          <div className="p-6 md:p-8">
            <div className="flex items-center gap-2 mb-4">
              <span className={`px-3 py-1 text-sm font-medium rounded-full ${getCategoryColor(post.category)}`}>
                {getCategoryText(post.category)}
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-serif font-bold text-cream-100 mb-4 leading-tight">
              {post.title}
            </h1>

            <div className="flex items-center justify-between mb-6 pb-6 border-b border-ink-700">
              <div className="flex items-center gap-3">
                {post.author.avatar ? (
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-gold-500/30"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center border-2 border-gold-500/30">
                    <User className="w-5 h-5 text-gold-400" />
                  </div>
                )}
                <div>
                  <p className="font-medium text-cream-200">{post.author.name}</p>
                  <p className="text-xs text-ink-500">{formatDateTime(post.createdAt)}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-ink-400 text-sm">
                  <Eye className="w-4 h-4" />
                  <span>{post.views}</span>
                </div>
              </div>
            </div>

            <div className="prose prose-invert max-w-none mb-6">
              <div className="text-cream-200 leading-relaxed whitespace-pre-wrap">
                {post.content}
              </div>
            </div>

            {post.images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                {post.images.map((image, index) => (
                  <div
                    key={index}
                    className="aspect-square rounded-lg overflow-hidden cursor-pointer group"
                    onClick={() => setSelectedImage(image)}
                  >
                    <img
                      src={image}
                      alt={`附图 ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between pt-6 border-t border-ink-700">
              <div className="flex items-center gap-6">
                <button
                  onClick={handleLike}
                  className={cn(
                    'flex items-center gap-2 transition-colors',
                    liked ? 'text-cinnabar-400' : 'text-ink-400 hover:text-cinnabar-400'
                  )}
                >
                  <Heart className={cn('w-5 h-5', liked && 'fill-current')} />
                  <span className="text-sm">{likeCount}</span>
                </button>
                <div className="flex items-center gap-2 text-ink-400">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm">{post._count.comments}</span>
                </div>
              </div>
              <button
                className="p-2 text-ink-400 hover:text-gold-400 transition-colors"
                title="分享"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </article>

        <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-serif font-bold text-cream-100 mb-4">
            发表评论
          </h2>
          <form onSubmit={handleSubmitComment}>
            <div className="flex gap-4">
              {session?.user.avatar ? (
                <img
                  src={session.user.avatar}
                  alt={session.user.name}
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-gold-400" />
                </div>
              )}
              <div className="flex-1">
                <textarea
                  value={comment}
                  onChange={(e) => {
                    setComment(e.target.value);
                    setCommentError('');
                  }}
                  placeholder={session ? '写下你的评论...' : '请先登录后再评论'}
                  rows={3}
                  className="input-field resize-none mb-2"
                  disabled={!session || submittingComment}
                />
                {commentError && (
                  <p className="text-cinnabar-400 text-sm mb-2">{commentError}</p>
                )}
                <div className="flex items-center justify-end">
                  <button
                    type="submit"
                    disabled={!session || submittingComment || !comment.trim()}
                    className="btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submittingComment ? (
                      <>
                        <div className="animate-spin w-4 h-4 border-2 border-ink-900 border-t-transparent rounded-full" />
                        发送中...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        发表评论
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>

        <div className="bg-ink-800/50 border border-gold-500/10 rounded-xl p-6">
          <h2 className="text-lg font-serif font-bold text-cream-100 mb-6">
            全部评论 ({post.comments.length})
          </h2>
          <div>
            {post.comments.length > 0 ? (
              post.comments.map((commentItem) => (
                <CommentItem key={commentItem.id} comment={commentItem} />
              ))
            ) : (
              <div className="text-center py-12">
                <MessageCircle className="w-12 h-12 text-ink-600 mx-auto mb-3" />
                <p className="text-ink-400">暂无评论，快来抢沙发吧！</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 p-2 text-white hover:text-gold-400 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="放大图片"
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
