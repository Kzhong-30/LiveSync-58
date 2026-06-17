import Link from 'next/link';
import { SearchCheck, Shield, Clock, Award, ArrowRight, Gem, Users, FileCheck } from 'lucide-react';
import ExpertCard from '@/components/ExpertCard';
import prisma from '@/lib/prisma';

export const metadata = {
  title: '鉴定中心 - 鉴宝阁',
  description: '专业古董鉴定服务，汇聚权威专家，为您的藏品提供专业鉴定',
};

export default async function AppraisalPage() {
  const experts = await prisma.expert.findMany({
    where: { isVerified: true },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },
    },
    orderBy: [{ rating: 'desc' }, { appraisalCount: 'desc' }],
    take: 4,
  });

  const stats = await prisma.$transaction([
    prisma.appraisal.count(),
    prisma.appraisal.count({ where: { status: 'COMPLETED' } }),
    prisma.expert.count({ where: { isVerified: true } }),
  ]);

  const [totalAppraisals, completedAppraisals, verifiedExperts] = stats;

  const features = [
    {
      icon: Shield,
      title: '权威认证',
      description: '所有鉴定师均经过严格资质审核，确保专业可靠',
    },
    {
      icon: Clock,
      title: '高效服务',
      description: '支付后48小时内完成鉴定，快速获取专业报告',
    },
    {
      icon: Award,
      title: '精准评估',
      description: '结合历史数据与市场行情，提供客观估价参考',
    },
    {
      icon: FileCheck,
      title: '完整报告',
      description: '包含真伪判定、年代评估、专业意见等完整内容',
    },
  ];

  const steps = [
    { number: '01', title: '选择专家', description: '根据藏品类别选择合适的鉴定专家' },
    { number: '02', title: '上传资料', description: '上传藏品照片和详细描述' },
    { number: '03', title: '支付费用', description: '安全支付鉴定费用' },
    { number: '04', title: '等待鉴定', description: '专家进行专业鉴定评估' },
    { number: '05', title: '查看报告', description: '获取详细的鉴定报告和估价' },
  ];

  return (
    <div className="min-h-screen">
      <div className="relative bg-gradient-to-br from-ink-800 via-ink-900 to-ink-800 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-gold-500 blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-gold-600 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold-500/10 rounded-full text-gold-400 text-sm mb-6">
              <Gem className="w-4 h-4" />
              <span>专业古董鉴定服务</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-cream-100 mb-6">
              专业鉴定 · <span className="text-gold-400">权威可信</span>
            </h1>
            <p className="text-xl text-cream-400 mb-8">
              汇聚业内顶尖鉴定专家，为您的藏品提供专业、客观、详尽的鉴定服务。
              真伪判定、年代评估、市场估价，一站式解决您的收藏疑问。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/appraisal/request"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gold-gradient text-ink-900 font-semibold rounded-xl hover:shadow-gold transition-all text-lg"
              >
                <SearchCheck className="w-5 h-5" />
                立即申请鉴定
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/experts"
                className="inline-flex items-center gap-2 px-8 py-4 bg-ink-700 text-cream-200 font-medium rounded-xl hover:bg-ink-600 transition-colors text-lg"
              >
                <Users className="w-5 h-5" />
                浏览专家库
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            <div className="text-center p-6 bg-ink-800/50 rounded-xl border border-gold-500/20">
              <div className="text-3xl md:text-4xl font-bold text-gold-400 mb-2">
                {totalAppraisals.toLocaleString()}
              </div>
              <div className="text-cream-400 text-sm">总鉴定数</div>
            </div>
            <div className="text-center p-6 bg-ink-800/50 rounded-xl border border-gold-500/20">
              <div className="text-3xl md:text-4xl font-bold text-gold-400 mb-2">
                {completedAppraisals.toLocaleString()}
              </div>
              <div className="text-cream-400 text-sm">已完成鉴定</div>
            </div>
            <div className="text-center p-6 bg-ink-800/50 rounded-xl border border-gold-500/20">
              <div className="text-3xl md:text-4xl font-bold text-gold-400 mb-2">
                {verifiedExperts.toLocaleString()}
              </div>
              <div className="text-cream-400 text-sm">认证专家</div>
            </div>
            <div className="text-center p-6 bg-ink-800/50 rounded-xl border border-gold-500/20">
              <div className="text-3xl md:text-4xl font-bold text-gold-400 mb-2">
                99.8%
              </div>
              <div className="text-cream-400 text-sm">用户满意度</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-cream-100 mb-4">鉴定流程</h2>
          <p className="text-cream-400">简单五步，轻松获取专业鉴定报告</p>
        </div>
        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold-500/30 to-transparent -translate-y-1/2" />
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-gradient flex items-center justify-center text-ink-900 font-bold text-xl shadow-gold">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-cream-100 mb-2">{step.title}</h3>
                <p className="text-cream-400 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-ink-800/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-cream-100 mb-4">我们的优势</h2>
            <p className="text-cream-400">专业、可信、便捷的鉴定服务</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-ink-800/50 rounded-xl border border-gold-500/20 hover:border-gold-500/50 transition-colors"
              >
                <div className="w-12 h-12 mb-4 rounded-lg bg-gold-500/20 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="text-lg font-semibold text-cream-100 mb-2">{feature.title}</h3>
                <p className="text-cream-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-serif font-bold text-cream-100 mb-2">推荐鉴定专家</h2>
            <p className="text-cream-400">经过严格认证的资深鉴定专家</p>
          </div>
          <Link
            href="/experts"
            className="hidden md:inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors"
          >
            查看全部专家
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experts.map((expert) => (
            <ExpertCard key={expert.id} expert={expert as any} />
          ))}
        </div>
        <div className="text-center mt-8 md:hidden">
          <Link
            href="/experts"
            className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors"
          >
            查看全部专家
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gold-900/20 via-gold-800/20 to-gold-900/20 border-y border-gold-500/20 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold text-cream-100 mb-4">
            准备好为您的藏品鉴定了吗？
          </h2>
          <p className="text-cream-400 mb-8 text-lg">
            立即提交鉴定申请，让专业专家为您的藏品保驾护航
          </p>
          <Link
            href="/appraisal/request"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gold-gradient text-ink-900 font-semibold rounded-xl hover:shadow-gold transition-all text-lg"
          >
            <SearchCheck className="w-5 h-5" />
            立即申请鉴定
          </Link>
        </div>
      </div>
    </div>
  );
}
