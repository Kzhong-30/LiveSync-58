'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
  ArrowLeft,
  Clock,
  CreditCard,
  User,
  FileText,
  Image as ImageIcon,
  Loader2,
  CheckCircle,
  Play,
  Edit3,
  Save,
} from 'lucide-react';
import AppraisalReport from '@/components/AppraisalReport';
import {
  cn,
  formatPrice,
  formatDateTime,
  getStatusText,
  getStatusColor,
} from '@/lib/utils';

interface Appraisal {
  id: string;
  itemId: string;
  applicantId: string;
  expertId: string;
  status: string;
  authenticity?: boolean;
  eraEstimate?: string;
  valueEstimate?: number;
  opinion?: string;
  images: string[];
  description: string;
  fee: number;
  paymentId?: string;
  completedAt?: string | Date;
  createdAt: string | Date;
  updatedAt: string | Date;
  expert?: {
    id: string;
    specialties: string[];
    rating: number;
    user: {
      id: string;
      name: string;
      avatar?: string;
    };
  };
  applicant?: {
    id: string;
    name: string;
    avatar?: string;
    email: string;
  };
  item?: {
    id: string;
    name: string;
    images: string[];
    owner: {
      id: string;
      name: string;
      avatar?: string;
    };
  };
}

export default function AppraisalDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const [appraisal, setAppraisal] = useState<Appraisal | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPaying, setIsPaying] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    authenticity: true,
    eraEstimate: '',
    valueEstimate: '',
    opinion: '',
  });

  const isExpert = session?.user?.role === 'EXPERT';
  const isAppraiser = isExpert && session?.user?.expertId === appraisal?.expertId;
  const isApplicant = session?.user?.id === appraisal?.applicantId;

  useEffect(() => {
    fetchAppraisal();
  }, [params.id]);

  const fetchAppraisal = async () => {
    try {
      const res = await fetch(`/api/appraisals/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setAppraisal(data);
        if (data.authenticity !== undefined) {
          setFormData({
            authenticity: data.authenticity,
            eraEstimate: data.eraEstimate || '',
            valueEstimate: data.valueEstimate?.toString() || '',
            opinion: data.opinion || '',
          });
        }
      } else if (res.status === 401) {
        router.push('/login');
      } else if (res.status === 403) {
        router.push('/appraisal');
      }
    } catch (error) {
      console.error('获取鉴定详情失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    if (!appraisal) return;
    setIsPaying(true);
    try {
      const res = await fetch(`/api/appraisals/${appraisal.id}/pay`, {
        method: 'POST',
      });
      if (res.ok) {
        fetchAppraisal();
      } else {
        const error = await res.json();
        alert(error.error || '支付失败');
      }
    } catch (error) {
      console.error('支付失败:', error);
      alert('支付失败');
    } finally {
      setIsPaying(false);
    }
  };

  const handleStartAppraisal = async () => {
    if (!appraisal) return;
    try {
      const res = await fetch(`/api/appraisals/${appraisal.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'IN_PROGRESS' }),
      });
      if (res.ok) {
        fetchAppraisal();
      }
    } catch (error) {
      console.error('开始鉴定失败:', error);
    }
  };

  const handleSaveReport = async () => {
    if (!appraisal) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/appraisals/${appraisal.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          status: 'COMPLETED',
        }),
      });
      if (res.ok) {
        setIsEditing(false);
        fetchAppraisal();
      } else {
        const error = await res.json();
        alert(error.error || '保存失败');
      }
    } catch (error) {
      console.error('保存报告失败:', error);
      alert('保存失败');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-gold-400 animate-spin" />
      </div>
    );
  }

  if (!appraisal) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FileText className="w-16 h-16 text-ink-500 mx-auto mb-4" />
          <p className="text-cream-400">鉴定记录不存在</p>
        </div>
      </div>
    );
  }

  const timeline = [
    {
      status: 'PENDING',
      title: '提交申请',
      description: '已提交鉴定申请，等待支付',
      time: appraisal.createdAt,
      completed: ['PENDING', 'PAID', 'IN_PROGRESS', 'COMPLETED', 'REJECTED'].includes(appraisal.status),
    },
    {
      status: 'PAID',
      title: '支付完成',
      description: '鉴定费用已支付，等待专家鉴定',
      time: appraisal.paymentId ? appraisal.createdAt : null,
      completed: ['PAID', 'IN_PROGRESS', 'COMPLETED', 'REJECTED'].includes(appraisal.status),
    },
    {
      status: 'IN_PROGRESS',
      title: '鉴定中',
      description: '专家正在进行专业鉴定',
      time: null,
      completed: ['IN_PROGRESS', 'COMPLETED'].includes(appraisal.status),
    },
    {
      status: 'COMPLETED',
      title: '鉴定完成',
      description: '鉴定报告已生成',
      time: appraisal.completedAt,
      completed: appraisal.status === 'COMPLETED',
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-cream-400 hover:text-gold-400 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          返回
        </button>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-cream-100 mb-2">
              鉴定详情
            </h1>
            <p className="text-cream-400">
              鉴定编号: {appraisal.id}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium',
                getStatusColor(appraisal.status)
              )}
            >
              {getStatusText(appraisal.status)}
            </span>
            {isApplicant && appraisal.status === 'PENDING' && (
              <button
                onClick={handlePayment}
                disabled={isPaying}
                className="px-6 py-2 bg-gold-gradient text-ink-900 font-medium rounded-lg hover:shadow-gold transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {isPaying ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <CreditCard className="w-4 h-4" />
                )}
                {isPaying ? '支付中...' : '立即支付'}
              </button>
            )}
            {isAppraiser && appraisal.status === 'PAID' && (
              <button
                onClick={handleStartAppraisal}
                className="px-6 py-2 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
              >
                <Play className="w-4 h-4" />
                开始鉴定
              </button>
            )}
            {isAppraiser && appraisal.status === 'IN_PROGRESS' && !isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="px-6 py-2 bg-gold-gradient text-ink-900 font-medium rounded-lg hover:shadow-gold transition-all flex items-center gap-2"
              >
                <Edit3 className="w-4 h-4" />
                填写报告
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
              <h2 className="text-xl font-semibold text-cream-100 mb-6">鉴定进度</h2>
              <div className="space-y-4">
                {timeline.map((item, index) => (
                  <div key={item.status} className="flex gap-4">
                    <div className="relative">
                      <div
                        className={cn(
                          'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors',
                          item.completed
                            ? 'bg-gold-500 border-gold-500 text-ink-900'
                            : 'bg-ink-700 border-ink-600 text-ink-400'
                        )}
                      >
                        <CheckCircle className="w-5 h-5" />
                      </div>
                      {index < timeline.length - 1 && (
                        <div
                          className={cn(
                            'absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-12',
                            item.completed && timeline[index + 1].completed
                              ? 'bg-gold-500'
                              : 'bg-ink-700'
                          )}
                        />
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <div className="flex items-center justify-between mb-1">
                        <h3
                          className={cn(
                            'font-medium',
                            item.completed ? 'text-cream-100' : 'text-ink-400'
                          )}
                        >
                          {item.title}
                        </h3>
                        {item.time && (
                          <span className="text-cream-400 text-sm">
                            {formatDateTime(item.time)}
                          </span>
                        )}
                      </div>
                      <p
                        className={cn(
                          'text-sm',
                          item.completed ? 'text-cream-400' : 'text-ink-500'
                        )}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {isAppraiser && isEditing ? (
              <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
                <h2 className="text-xl font-semibold text-cream-100 mb-6">填写鉴定报告</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-cream-200 font-medium mb-3">真伪判定</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="authenticity"
                          checked={formData.authenticity === true}
                          onChange={() => setFormData({ ...formData, authenticity: true })}
                          className="w-4 h-4 text-gold-500"
                        />
                        <span className="text-cream-200">真品</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="authenticity"
                          checked={formData.authenticity === false}
                          onChange={() => setFormData({ ...formData, authenticity: false })}
                          className="w-4 h-4 text-gold-500"
                        />
                        <span className="text-cream-200">赝品</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-cream-200 font-medium mb-2">年代评估</label>
                    <input
                      type="text"
                      value={formData.eraEstimate}
                      onChange={(e) => setFormData({ ...formData, eraEstimate: e.target.value })}
                      placeholder="例如：清代乾隆年间"
                      className="w-full px-4 py-3 bg-ink-700 border border-ink-600 rounded-lg text-cream-200 placeholder-ink-400 focus:outline-none focus:border-gold-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-cream-200 font-medium mb-2">市场估价 (元)</label>
                    <input
                      type="number"
                      value={formData.valueEstimate}
                      onChange={(e) => setFormData({ ...formData, valueEstimate: e.target.value })}
                      placeholder="请输入估价金额"
                      className="w-full px-4 py-3 bg-ink-700 border border-ink-600 rounded-lg text-cream-200 placeholder-ink-400 focus:outline-none focus:border-gold-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-cream-200 font-medium mb-2">专业鉴定意见</label>
                    <textarea
                      value={formData.opinion}
                      onChange={(e) => setFormData({ ...formData, opinion: e.target.value })}
                      placeholder="请详细描述鉴定依据、特征分析、保存状况等专业意见..."
                      rows={8}
                      className="w-full px-4 py-3 bg-ink-700 border border-ink-600 rounded-lg text-cream-200 placeholder-ink-400 focus:outline-none focus:border-gold-500/50 resize-none"
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setIsEditing(false)}
                      className="flex-1 py-3 bg-ink-700 text-cream-200 font-medium rounded-lg hover:bg-ink-600 transition-colors"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleSaveReport}
                      disabled={saving}
                      className="flex-1 py-3 bg-gold-gradient text-ink-900 font-medium rounded-lg hover:shadow-gold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {saving ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Save className="w-5 h-5" />
                      )}
                      {saving ? '保存中...' : '保存并完成'}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <AppraisalReport appraisal={appraisal as any} />
            )}

            <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
              <h2 className="text-xl font-semibold text-cream-100 mb-4 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-gold-400" />
                藏品图片
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {appraisal.images.map((image, index) => (
                  <div
                    key={index}
                    className="aspect-square rounded-lg overflow-hidden border border-gold-500/20 cursor-pointer hover:border-gold-500/50 transition-colors"
                  >
                    <img
                      src={image}
                      alt={`藏品图 ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
              <h2 className="text-xl font-semibold text-cream-100 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-gold-400" />
                藏品描述
              </h2>
              <p className="text-cream-300 leading-relaxed whitespace-pre-wrap">
                {appraisal.description}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
              <h2 className="text-lg font-semibold text-cream-100 mb-4">鉴定信息</h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-cream-400">鉴定费用</span>
                  <span className="text-gold-400 font-semibold">
                    {formatPrice(appraisal.fee)}
                  </span>
                </div>
                {appraisal.paymentId && (
                  <div className="flex justify-between">
                    <span className="text-cream-400">支付单号</span>
                    <span className="text-cream-200 text-sm font-mono">
                      {appraisal.paymentId}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-cream-400">申请时间</span>
                  <span className="text-cream-200 text-sm">
                    {formatDateTime(appraisal.createdAt)}
                  </span>
                </div>
                {appraisal.completedAt && (
                  <div className="flex justify-between">
                    <span className="text-cream-400">完成时间</span>
                    <span className="text-cream-200 text-sm">
                      {formatDateTime(appraisal.completedAt)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {appraisal.expert && (
              <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
                <h2 className="text-lg font-semibold text-cream-100 mb-4">鉴定专家</h2>
                <div className="flex items-center gap-4">
                  {appraisal.expert.user.avatar ? (
                    <img
                      src={appraisal.expert.user.avatar}
                      alt={appraisal.expert.user.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-gold-500/30"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-gold-500/20 flex items-center justify-center border-2 border-gold-500/30">
                      <User className="w-7 h-7 text-gold-400" />
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-cream-100">
                      {appraisal.expert.user.name}
                    </p>
                    <p className="text-sm text-cream-400">
                      评分 {Number(appraisal.expert.rating).toFixed(1)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {appraisal.expert.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="px-2 py-0.5 bg-ink-700 text-cream-300 text-xs rounded-md"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {appraisal.applicant && (
              <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
                <h2 className="text-lg font-semibold text-cream-100 mb-4">申请人</h2>
                <div className="flex items-center gap-4">
                  {appraisal.applicant.avatar ? (
                    <img
                      src={appraisal.applicant.avatar}
                      alt={appraisal.applicant.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-gold-500/30"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-gold-500/20 flex items-center justify-center border-2 border-gold-500/30">
                      <User className="w-7 h-7 text-gold-400" />
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-cream-100">
                      {appraisal.applicant.name}
                    </p>
                    <p className="text-sm text-cream-400">
                      {appraisal.applicant.email}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
