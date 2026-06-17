import Link from 'next/link';
import { Gem, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink-800 border-t border-gold-500/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center">
                <Gem className="w-6 h-6 text-ink-900" />
              </div>
              <span className="text-xl font-serif font-bold text-gold-400">鉴宝阁</span>
            </Link>
            <p className="text-cream-400 text-sm leading-relaxed">
              专业的古董鉴定交流平台，汇聚权威专家，为藏友提供专业、可信、便捷的收藏服务。
            </p>
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-ink-700 flex items-center justify-center hover:bg-gold-500/20 transition-colors cursor-pointer">
                <span className="text-gold-400 text-xs">微</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-ink-700 flex items-center justify-center hover:bg-gold-500/20 transition-colors cursor-pointer">
                <span className="text-gold-400 text-xs">博</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-ink-700 flex items-center justify-center hover:bg-gold-500/20 transition-colors cursor-pointer">
                <span className="text-gold-400 text-xs">抖</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-cream-100 font-medium mb-4">快速链接</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/items" className="text-cream-400 hover:text-gold-400 text-sm transition-colors">
                  藏品库
                </Link>
              </li>
              <li>
                <Link href="/appraisal" className="text-cream-400 hover:text-gold-400 text-sm transition-colors">
                  鉴定中心
                </Link>
              </li>
              <li>
                <Link href="/market" className="text-cream-400 hover:text-gold-400 text-sm transition-colors">
                  交易市场
                </Link>
              </li>
              <li>
                <Link href="/experts" className="text-cream-400 hover:text-gold-400 text-sm transition-colors">
                  专家库
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-cream-100 font-medium mb-4">帮助中心</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/wiki" className="text-cream-400 hover:text-gold-400 text-sm transition-colors">
                  知识百科
                </Link>
              </li>
              <li>
                <Link href="/forum" className="text-cream-400 hover:text-gold-400 text-sm transition-colors">
                  社区交流
                </Link>
              </li>
              <li>
                <Link href="#" className="text-cream-400 hover:text-gold-400 text-sm transition-colors">
                  鉴定流程
                </Link>
              </li>
              <li>
                <Link href="#" className="text-cream-400 hover:text-gold-400 text-sm transition-colors">
                  交易规则
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-cream-100 font-medium mb-4">联系我们</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <span className="text-cream-400 text-sm">contact@jiabaoge.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <span className="text-cream-400 text-sm">400-888-6666</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <span className="text-cream-400 text-sm">北京市朝阳区文化创意产业园A座</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ink-700 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-ink-400 text-sm">
            © {currentYear} 鉴宝阁. 保留所有权利.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-ink-400 hover:text-cream-400 text-sm transition-colors">
              用户协议
            </Link>
            <Link href="#" className="text-ink-400 hover:text-cream-400 text-sm transition-colors">
              隐私政策
            </Link>
            <Link href="#" className="text-ink-400 hover:text-cream-400 text-sm transition-colors">
              关于我们
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
