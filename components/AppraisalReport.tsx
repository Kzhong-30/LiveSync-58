'use client';

import { CheckCircle, XCircle, Calendar, DollarSign, FileText, Award, User } from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';

interface Appraisal {
  id: string;
  authenticity?: boolean;
  eraEstimate?: string;
  valueEstimate?: number;
  opinion?: string;
  completedAt?: string | Date;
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
  item?: {
    id: string;
    name: string;
    images: string[];
  };
}

interface AppraisalReportProps {
  appraisal: Appraisal;
}

export default function AppraisalReport({ appraisal }: AppraisalReportProps) {
  const isCompleted = appraisal.authenticity !== undefined;

  if (!isCompleted) {
    return (
      <div className="bg-ink-800/50 border border-gold-500/20 rounded-xl p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-ink-700 flex items-center justify-center">
          <FileText className="w-8 h-8 text-ink-500" />
        </div>
        <h3 className="text-lg font-medium text-cream-300 mb-2">鉴定报告尚未生成</h3>
        <p className="text-cream-400 text-sm">专家正在鉴定中，请耐心等待...</p>
      </div>
    );
  }

  return (
    <div className="bg-ink-800/50 border border-gold-500/20 rounded-xl overflow-hidden">
      <div className="relative bg-gradient-to-r from-ink-800 via-ink-700 to-ink-800 p-6 border-b border-gold-500/20">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gold-gradient" />
        
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-serif font-bold text-gold-400 mb-1">
              古董鉴定报告
            </h2>
            <p className="text-cream-400 text-sm">
              报告编号: {appraisal.id}
            </p>
          </div>

          <div className="relative">
            <div
              className={`w-28 h-28 rounded-full border-4 flex items-center justify-center transform rotate-[-15deg] ${
                appraisal.authenticity
                  ? 'border-red-500/60 bg-red-500/10'
                  : 'border-gray-500/60 bg-gray-500/10'
              }`}
            >
              <div className="text-center">
                {appraisal.authenticity ? (
                  <>
                    <CheckCircle className="w-8 h-8 text-red-500 mx-auto mb-1" />
                    <span className="text-red-500 font-bold text-lg">真品</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-8 h-8 text-gray-500 mx-auto mb-1" />
                    <span className="text-gray-500 font-bold text-lg">赝品</span>
                  </>
                )}
              </div>
            </div>
            <div className="absolute inset-0 rounded-full border border-dashed border-gold-500/30" />
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-ink-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 text-cream-400 text-sm mb-2">
              <Calendar className="w-4 h-4 text-gold-400" />
              <span>年代评估</span>
            </div>
            <p className="text-xl font-semibold text-cream-100">
              {appraisal.eraEstimate || '待评估'}
            </p>
          </div>

          <div className="bg-ink-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 text-cream-400 text-sm mb-2">
              <DollarSign className="w-4 h-4 text-gold-400" />
              <span>市场估价</span>
            </div>
            <p className="text-xl font-semibold text-gold-400">
              {appraisal.valueEstimate ? formatPrice(appraisal.valueEstimate) : '待评估'}
            </p>
          </div>

          <div className="bg-ink-700/50 rounded-lg p-4">
            <div className="flex items-center gap-2 text-cream-400 text-sm mb-2">
              <Award className="w-4 h-4 text-gold-400" />
              <span>鉴定日期</span>
            </div>
            <p className="text-xl font-semibold text-cream-100">
              {appraisal.completedAt ? formatDate(appraisal.completedAt) : '待完成'}
            </p>
          </div>
        </div>

        <div className="bg-ink-700/30 rounded-lg p-5">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-cream-100 mb-4">
            <FileText className="w-5 h-5 text-gold-400" />
            专业鉴定意见
          </h3>
          <div className="prose prose-invert max-w-none">
            <p className="text-cream-300 leading-relaxed whitespace-pre-wrap">
              {appraisal.opinion || '暂无鉴定意见'}
            </p>
          </div>
        </div>

        {appraisal.item?.images && appraisal.item.images.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-cream-100 mb-4">藏品图片</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {appraisal.item.images.map((image, index) => (
                <div
                  key={index}
                  className="aspect-square rounded-lg overflow-hidden border border-gold-500/20"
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
        )}

        <div className="pt-4 border-t border-ink-700">
          <h3 className="text-lg font-semibold text-cream-100 mb-4">鉴定专家</h3>
          <div className="flex items-center gap-4 bg-ink-700/30 rounded-lg p-4">
            {appraisal.expert?.user.avatar ? (
              <img
                src={appraisal.expert.user.avatar}
                alt={appraisal.expert.user.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-gold-500/30"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gold-500/20 flex items-center justify-center border-2 border-gold-500/30">
                <User className="w-8 h-8 text-gold-400" />
              </div>
            )}
            <div>
              <h4 className="text-lg font-medium text-cream-100">
                {appraisal.expert?.user.name}
              </h4>
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1 text-gold-400 text-sm">
                  <Award className="w-4 h-4" />
                  <span>评分 {Number(appraisal.expert?.rating).toFixed(1)}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {appraisal.expert?.specialties.slice(0, 3).map((specialty) => (
                    <span
                      key={specialty}
                      className="px-2 py-0.5 bg-ink-700 text-cream-300 text-xs rounded"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
