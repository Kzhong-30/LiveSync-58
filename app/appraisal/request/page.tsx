'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
  SearchCheck,
  Upload,
  X,
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  User,
  FileText,
  Image as ImageIcon,
  Loader2,
} from 'lucide-react';
import ExpertCard from '@/components/ExpertCard';
import { cn, formatPrice } from '@/lib/utils';

interface Expert {
  id: string;
  userId: string;
  specialties: string[];
  bio: string;
  fee: number;
  rating: number;
  appraisalCount: number;
  isVerified: boolean;
  user: {
    id: string;
    name: string;
    avatar?: string;
  };
}

const specialties = [
  '全部',
  '瓷器',
  '玉器',
  '书画',
  '青铜器',
  '家具',
  '钱币',
  '杂项',
];

export default function RequestAppraisalPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [experts, setExperts] = useState<Expert[]>([]);
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [selectedSpecialty, setSelectedSpecialty] = useState('全部');
  const [images, setImages] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [createdAppraisalId, setCreatedAppraisalId] = useState<string | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login?callbackUrl=/appraisal/request');
    }
  }, [status, router]);

  useEffect(() => {
    fetchExperts();
  }, [selectedSpecialty]);

  const fetchExperts = async () => {
    try {
      const url = selectedSpecialty === '全部'
        ? '/api/experts?isVerified=true'
        : `/api/experts?specialty=${encodeURIComponent(selectedSpecialty)}&isVerified=true`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setExperts(data);
      }
    } catch (error) {
      console.error('获取专家列表失败:', error);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImages((prev) => [...prev, event.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!selectedExpert || images.length === 0 || !description.trim()) {
      alert('请填写完整信息');
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/appraisals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          expertId: selectedExpert.id,
          images: images,
          description: description.trim(),
          fee: selectedExpert.fee,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setCreatedAppraisalId(data.id);
        setStep(3);
      } else {
        const error = await res.json();
        alert(error.error || '提交失败，请重试');
      }
    } catch (error) {
      console.error('提交鉴定申请失败:', error);
      alert('提交失败，请重试');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePayment = async () => {
    if (!createdAppraisalId) return;

    setIsPaying(true);
    try {
      const res = await fetch(`/api/appraisals/${createdAppraisalId}/pay`, {
        method: 'POST',
      });

      if (res.ok) {
        const data = await res.json();
        setPaymentSuccess(true);
        setTimeout(() => {
          router.push(`/appraisal/${createdAppraisalId}`);
        }, 2000);
      } else {
        const error = await res.json();
        alert(error.error || '支付失败，请重试');
      }
    } catch (error) {
      console.error('支付失败:', error);
      alert('支付失败，请重试');
    } finally {
      setIsPaying(false);
    }
  };

  const canProceed = () => {
    if (step === 1) return selectedExpert !== null;
    if (step === 2) return images.length > 0 && description.trim().length > 0;
    return false;
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-gold-400 animate-spin" />
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const steps = [
    { number: 1, title: '选择鉴定师', icon: User },
    { number: 2, title: '上传资料', icon: FileText },
    { number: 3, title: '确认支付', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-cream-400 hover:text-gold-400 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          返回
        </button>

        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif font-bold text-cream-100 mb-4">
            提交鉴定申请
          </h1>
          <p className="text-cream-400">选择鉴定师，上传藏品资料，获取专业鉴定报告</p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-10">
          {steps.map((s, index) => (
            <div key={s.number} className="flex items-center">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    'w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all',
                    step === s.number
                      ? 'bg-gold-500 border-gold-500 text-ink-900'
                      : step > s.number
                      ? 'bg-green-500/20 border-green-500 text-green-400'
                      : 'bg-ink-700 border-ink-600 text-ink-400'
                  )}
                >
                  {step > s.number ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <s.icon className="w-5 h-5" />
                  )}
                </div>
                <span
                  className={cn(
                    'text-sm font-medium hidden sm:inline',
                    step >= s.number ? 'text-cream-200' : 'text-ink-400'
                  )}
                >
                  {s.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'w-16 sm:w-24 h-0.5 mx-4',
                    step > s.number ? 'bg-green-500' : 'bg-ink-700'
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
              <h2 className="text-xl font-semibold text-cream-100 mb-4">选择藏品类别</h2>
              <div className="flex flex-wrap gap-2">
                {specialties.map((specialty) => (
                  <button
                    key={specialty}
                    onClick={() => setSelectedSpecialty(specialty)}
                    className={cn(
                      'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                      selectedSpecialty === specialty
                        ? 'bg-gold-500 text-ink-900'
                        : 'bg-ink-700 text-cream-300 hover:bg-ink-600'
                    )}
                  >
                    {specialty}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-cream-100 mb-4">选择鉴定师</h2>
              <div className="space-y-4">
                {experts.length === 0 ? (
                  <div className="text-center py-12 bg-ink-800/50 rounded-xl border border-gold-500/20">
                    <SearchCheck className="w-12 h-12 text-ink-500 mx-auto mb-4" />
                    <p className="text-cream-400">暂无该类别的鉴定师</p>
                  </div>
                ) : (
                  experts.map((expert) => (
                    <ExpertCard
                      key={expert.id}
                      expert={expert}
                      selected={selectedExpert?.id === expert.id}
                      onSelect={setSelectedExpert}
                      showSelectButton
                    />
                  ))
                )}
              </div>
            </div>

            {selectedExpert && (
              <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-cream-400 text-sm">已选择鉴定师</p>
                    <p className="text-lg font-semibold text-cream-100">
                      {selectedExpert.user.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-cream-400 text-sm">鉴定费用</p>
                    <p className="text-2xl font-bold text-gold-400">
                      {formatPrice(selectedExpert.fee)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
              <h2 className="text-xl font-semibold text-cream-100 mb-4 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-gold-400" />
                上传藏品图片
              </h2>
              <p className="text-cream-400 text-sm mb-4">
                请上传清晰的藏品照片，建议多角度拍摄（正面、背面、细节、落款等），至少上传1张，最多9张
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                {images.map((image, index) => (
                  <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-ink-700">
                    <img
                      src={image}
                      alt={`藏品图 ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {images.length < 9 && (
                  <label className="aspect-square rounded-lg border-2 border-dashed border-ink-600 flex flex-col items-center justify-center cursor-pointer hover:border-gold-500/50 transition-colors bg-ink-700/50">
                    <Upload className="w-8 h-8 text-ink-400 mb-2" />
                    <span className="text-xs text-ink-400">上传图片</span>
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

            <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
              <h2 className="text-xl font-semibold text-cream-100 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-gold-400" />
                描述藏品信息
              </h2>
              <p className="text-cream-400 text-sm mb-4">
                请详细描述藏品的来源、尺寸、材质、历史背景等信息，有助于专家更准确地鉴定
              </p>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="请详细描述您的藏品信息，包括但不限于：
1. 藏品来源（家传、购买、赠送等）
2. 藏品尺寸（高度、宽度、重量等）
3. 材质（瓷、玉、铜、木等）
4. 历史背景（已知年代、传承故事等）
5. 您关注的问题（真伪、年代、价值等）"
                rows={8}
                className="w-full px-4 py-3 bg-ink-700 border border-ink-600 rounded-lg text-cream-200 placeholder-ink-400 focus:outline-none focus:border-gold-500/50 resize-none"
              />
              <p className="text-right text-cream-400 text-sm mt-2">
                {description.length} / 2000 字
              </p>
            </div>

            {selectedExpert && (
              <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
                <h3 className="text-lg font-semibold text-cream-100 mb-4">申请信息确认</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-cream-400">鉴定师</span>
                    <span className="text-cream-200">{selectedExpert.user.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cream-400">图片数量</span>
                    <span className="text-cream-200">{images.length} 张</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cream-400">描述字数</span>
                    <span className="text-cream-200">{description.length} 字</span>
                  </div>
                  <div className="border-t border-ink-700 pt-3 flex justify-between">
                    <span className="text-cream-200 font-medium">鉴定费用</span>
                    <span className="text-2xl font-bold text-gold-400">
                      {formatPrice(selectedExpert.fee)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            {paymentSuccess ? (
              <div className="bg-ink-800/50 rounded-xl p-12 border border-gold-500/20 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Check className="w-10 h-10 text-green-400" />
                </div>
                <h2 className="text-2xl font-bold text-cream-100 mb-2">支付成功！</h2>
                <p className="text-cream-400 mb-4">
                  您的鉴定申请已提交成功，专家将尽快为您鉴定
                </p>
                <p className="text-cream-400 text-sm">
                  即将跳转到鉴定详情页...
                </p>
              </div>
            ) : (
              <>
                <div className="bg-ink-800/50 rounded-xl p-6 border border-gold-500/20">
                  <h2 className="text-xl font-semibold text-cream-100 mb-6 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-gold-400" />
                    确认支付
                  </h2>

                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between py-3 border-b border-ink-700">
                      <span className="text-cream-400">鉴定服务</span>
                      <span className="text-cream-200">古董鉴定</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-ink-700">
                      <span className="text-cream-400">鉴定师</span>
                      <span className="text-cream-200">{selectedExpert?.user.name}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-ink-700">
                      <span className="text-cream-400">鉴定内容</span>
                      <span className="text-cream-200">真伪判定、年代评估、市场估价、专业意见</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-ink-700">
                      <span className="text-cream-400">预计完成时间</span>
                      <span className="text-cream-200">48小时内</span>
                    </div>
                    <div className="flex justify-between py-4">
                      <span className="text-lg font-semibold text-cream-100">应付金额</span>
                      <span className="text-3xl font-bold text-gold-400">
                        {formatPrice(selectedExpert?.fee || 0)}
                      </span>
                    </div>
                  </div>

                  <div className="bg-ink-700/50 rounded-lg p-4 mb-6">
                    <h3 className="font-medium text-cream-100 mb-3">选择支付方式</h3>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3 p-3 rounded-lg border border-gold-500/50 bg-gold-500/10 cursor-pointer">
                        <div className="w-5 h-5 rounded-full border-2 border-gold-500 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-gold-500" />
                        </div>
                        <span className="text-cream-100">模拟支付</span>
                        <span className="ml-auto text-xs text-gold-400 px-2 py-0.5 bg-gold-500/20 rounded">
                          演示
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-6">
                    <p className="text-yellow-400 text-sm">
                      温馨提示：本平台为演示站点，支付功能为模拟，不会产生真实费用。
                      点击支付后将模拟支付成功流程。
                    </p>
                  </div>
                </div>

                <button
                  onClick={handlePayment}
                  disabled={isPaying}
                  className="w-full py-4 bg-gold-gradient text-ink-900 font-semibold rounded-xl hover:shadow-gold transition-all text-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isPaying ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      支付中...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5" />
                      确认支付 {formatPrice(selectedExpert?.fee || 0)}
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        )}

        {step < 3 && (
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="flex-1 py-3 bg-ink-700 text-cream-200 font-medium rounded-xl hover:bg-ink-600 transition-colors flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-5 h-5" />
                上一步
              </button>
            )}
            <button
              onClick={() => {
                if (step === 2) {
                  handleSubmit();
                } else {
                  setStep(step + 1);
                }
              }}
              disabled={!canProceed() || isLoading}
              className="flex-1 py-3 bg-gold-gradient text-ink-900 font-medium rounded-xl hover:shadow-gold transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  提交中...
                </>
              ) : step === 2 ? (
                <>
                  提交申请
                  <Check className="w-5 h-5" />
                </>
              ) : (
                <>
                  下一步
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
