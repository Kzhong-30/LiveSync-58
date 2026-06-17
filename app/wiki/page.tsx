'use client';

import { useState } from 'react';
import {
  BookOpen,
  Search,
  TrendingUp,
  SearchCheck,
  Gem,
  History,
  Lightbulb,
  ChevronRight,
} from 'lucide-react';
import ArticleCard from '@/components/ArticleCard';
import { cn } from '@/lib/utils';

const mockArticles = [
  {
    id: '1',
    title: '宋代汝窑瓷器的鉴定要点与特征分析',
    summary: '汝窑作为宋代五大名窑之首，其瓷器以天青色釉、开片纹、香灰胎等特征著称。本文详细介绍汝窑瓷器的鉴定方法。',
    content: '汝窑是宋代五大名窑之一，窑址在今河南省宝丰县清凉寺。汝窑瓷器的特征主要有以下几点：\n\n1. **釉色**：汝窑瓷器的釉色以天青色为主，有"雨过天晴云破处"之美誉。釉色温润如玉，釉面莹润光泽。\n\n2. **开片**：汝窑瓷器的釉面通常有细密的开片纹，俗称"蟹爪纹"。这是由于胎釉膨胀系数不同所致。\n\n3. **胎质**：汝窑瓷器的胎质细腻，胎色呈香灰色，俗称"香灰胎"。\n\n4. **支钉**：汝窑瓷器多采用支钉烧造，底部可见细小的支钉痕，通常为3-5个。\n\n5. **器型**：汝窑瓷器的器型多为盘、碗、洗、瓶等，造型古朴典雅。',
    category: '古董分类',
    coverImage: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&h=600&fit=crop',
    views: 12580,
    publishDate: '2024-01-15',
    author: '张明远',
  },
  {
    id: '2',
    title: '中国书画鉴定的基本方法与技巧',
    summary: '书画鉴定是一门综合性学问，需要掌握笔墨、纸绢、印章、款识等多方面的知识。本文介绍书画鉴定的基本方法。',
    content: '书画鉴定是文物鉴定中的重要门类，需要鉴定者具备多方面的知识和经验。以下是书画鉴定的基本方法：\n\n1. **笔墨鉴定**：不同书画家的笔墨风格各具特色，通过分析用笔用墨的特点，可以判断作品的真伪。\n\n2. **纸绢鉴定**：不同时代的纸绢有不同的特征，了解纸绢的发展演变是鉴定的重要依据。\n\n3. **印章鉴定**：书画家的印章通常有固定的样式和刀法，通过比对印章可以辅助鉴定。\n\n4. **款识鉴定**：款识是书画家在作品上的题字，其书法风格和内容也是鉴定的重要依据。\n\n5. **文献考证**：查阅相关文献资料，了解作品的流传经历和著录情况。',
    category: '鉴定技巧',
    coverImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
    views: 8920,
    publishDate: '2024-01-10',
    author: '李墨轩',
  },
  {
    id: '3',
    title: '2024年古董收藏市场行情分析与展望',
    summary: '回顾2023年古董市场表现，分析热门板块，展望2024年市场趋势，为收藏投资者提供参考建议。',
    content: '2023年古董收藏市场整体呈现回暖趋势，各大拍卖公司的成交率和成交额均有所提升。以下是对2024年市场的分析与展望：\n\n**市场回顾**：\n- 瓷器板块：明清官窑瓷器依然是市场热点，精品价格稳中有升。\n- 书画板块：近现代名家书画表现强劲，古代书画精品稀缺。\n- 玉器板块：和田玉、翡翠价格持续上涨，尤其是高品质原料。\n\n**市场展望**：\n- 高端精品仍将是市场追逐的对象，价格有望继续攀升。\n- 中青年艺术家作品逐渐受到关注，具有较大的升值潜力。\n- 线上交易平台发展迅速，交易方式更加多元化。\n\n**投资建议**：\n- 收藏投资应注重精品意识，宁缺毋滥。\n- 关注市场热点，但避免盲目跟风。\n- 注重藏品的文化价值和艺术价值。',
    category: '市场行情',
    coverImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop',
    views: 15680,
    publishDate: '2024-01-05',
    author: '王财经',
  },
  {
    id: '4',
    title: '明清玉器的工艺特征与鉴别',
    summary: '明清玉器是中国古代玉器发展的巅峰时期，其工艺精湛、题材丰富。本文介绍明清玉器的鉴定要点。',
    content: '明清玉器以其精湛的工艺和丰富的题材著称，是玉器收藏的重要品类。以下是明清玉器的主要特征：\n\n**明代玉器特征**：\n- 玉质：明代玉器多用和田玉，玉质温润细腻。\n- 工艺：明代玉器雕工粗犷有力，线条简练明快。\n- 题材：常见题材有龙纹、凤纹、花卉、人物等。\n\n**清代玉器特征**：\n- 玉质：清代玉器玉质更佳，白玉、青玉、碧玉均有使用。\n- 工艺：清代玉器雕工精细，抛光讲究，俗称"乾隆工"。\n- 题材：清代玉器题材更加丰富，出现了大量仿古和仿生作品。\n\n**鉴别要点**：\n- 观察玉质的温润度和光泽。\n- 分析雕工的时代特征。\n- 注意沁色和包浆的自然程度。',
    category: '古董分类',
    coverImage: 'https://images.unsplash.com/photo-1615485737651-c5b7d91db5f8?w=800&h=600&fit=crop',
    views: 9870,
    publishDate: '2024-01-01',
    author: '赵玉卿',
  },
  {
    id: '5',
    title: '青铜器辨伪的方法与要点',
    summary: '青铜器作伪历史悠久，辨伪难度较大。本文从器型、纹饰、铭文、锈色等方面介绍青铜器鉴定方法。',
    content: '青铜器鉴定是文物鉴定中的难点之一，需要综合多方面因素进行判断。\n\n**器型鉴定**：\n不同时期的青铜器有不同的器型特征，熟悉各时期的典型器型是鉴定的基础。\n\n**纹饰鉴定**：\n青铜器的纹饰具有鲜明的时代特征，如云雷纹、饕餮纹、龙纹等在不同时期有不同的表现形式。\n\n**铭文鉴定**：\n铭文是青铜器鉴定的重要依据，不同时期的铭文内容、字体、铸刻方式都有所不同。\n\n**锈色鉴定**：\n自然形成的锈色层次分明、结构稳定，而伪锈通常颜色鲜艳、容易脱落。\n\n**工艺鉴定**：\n古代青铜器多采用范铸法，现代仿品多采用失蜡法，两者在工艺痕迹上有所区别。',
    category: '鉴定技巧',
    coverImage: 'https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=800&h=600&fit=crop',
    views: 7650,
    publishDate: '2023-12-28',
    author: '周青铜',
  },
  {
    id: '6',
    title: '古典家具的收藏价值与投资前景',
    summary: '明清古典家具因其独特的艺术价值和实用功能，成为收藏市场的重要板块。本文分析其收藏价值与投资前景。',
    content: '明清古典家具是中国传统工艺的杰出代表，具有很高的艺术价值和收藏价值。\n\n**收藏价值**：\n- **历史价值**：反映了当时的社会生活和工艺水平。\n- **艺术价值**：造型优美、工艺精湛、装饰华丽。\n- **实用价值**：兼具实用性和观赏性。\n- **材质价值**：多用黄花梨、紫檀等珍贵木材。\n\n**投资前景**：\n- 资源稀缺性：珍贵木材日益稀缺，价格持续上涨。\n- 文化认同：随着文化自信的提升，传统家具越来越受到重视。\n- 市场需求：高净值人群对精品家具的需求稳定增长。\n\n**投资建议**：\n- 注重材质和工艺，优先选择精品。\n- 关注明式家具和清式家具的不同特点。\n- 注意鉴别真伪，避免购买仿品。',
    category: '市场行情',
    coverImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop',
    views: 11230,
    publishDate: '2023-12-25',
    author: '陈木匠',
  },
  {
    id: '7',
    title: '古钱币的收藏入门知识',
    summary: '古钱币收藏入门门槛较低，但要精通却不容易。本文介绍古钱币收藏的基本知识和入门技巧。',
    content: '古钱币收藏是大众收藏的热门品类，以下是入门必备知识：\n\n**钱币种类**：\n- 先秦钱币：刀币、布币、圆钱等。\n- 秦汉钱币：半两、五铢等。\n- 唐宋钱币：开元通宝、崇宁通宝等。\n- 明清钱币：洪武通宝、康熙通宝等。\n\n**鉴定要点**：\n- 看铜质：不同时期用铜不同。\n- 观锈色：自然形成的锈色有层次感。\n- 察文字：钱文的字体风格具有时代特征。\n- 听声音：古钱币掷地声音较暗哑。\n\n**收藏建议**：\n- 从普通品开始，循序渐进。\n- 注重品相，好品相差价很大。\n- 了解历史背景，增加收藏乐趣。',
    category: '收藏知识',
    coverImage: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=600&fit=crop',
    views: 18900,
    publishDate: '2023-12-20',
    author: '钱多多',
  },
  {
    id: '8',
    title: '中国古代文房四宝的收藏与鉴赏',
    summary: '笔墨纸砚是中国传统文房用具，具有深厚的文化内涵和收藏价值。本文介绍文房四宝的鉴赏知识。',
    content: '文房四宝是中国传统文化的重要组成部分，具有很高的收藏价值。\n\n**毛笔**：\n- 湖笔、宣笔是著名品牌。\n- 毛笔的好坏主要看"尖、齐、圆、健"。\n- 收藏老毛笔要注意笔杆的材质和工艺。\n\n**墨**：\n- 徽墨最为著名。\n- 老墨的收藏价值较高，尤其是名家制墨。\n- 注意墨的质地、气味、墨模雕刻。\n\n**纸**：\n- 宣纸是最名贵的书画用纸。\n- 老纸尤其是明清时期的宣纸价值很高。\n- 注意纸张的原料、帘纹、年代特征。\n\n**砚台**：\n- 端砚、歙砚、洮砚、澄泥砚为四大名砚。\n- 砚台的收藏讲究石质、雕刻、铭文。\n- 端砚的石品花纹如青花、火捺、冰纹等是重要的鉴赏点。',
    category: '收藏知识',
    coverImage: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=600&fit=crop',
    views: 9340,
    publishDate: '2023-12-18',
    author: '苏文房',
  },
  {
    id: '9',
    title: '唐代金银器的艺术成就与鉴定',
    summary: '唐代金银器工艺精湛、造型精美，代表了中国古代金银器制作的最高水平。本文介绍其艺术特色与鉴定方法。',
    content: '唐代金银器是中国古代工艺美术的瑰宝，具有极高的艺术价值和历史价值。\n\n**艺术成就**：\n- **造型多样**：碗、盘、杯、壶、盒等器型丰富。\n- **装饰精美**：常用鎏金、錾刻、镶嵌等工艺。\n- **风格融合**：融合了中原、波斯、中亚等多种文化元素。\n\n**时代特征**：\n- 初唐：风格简朴，受六朝影响较深。\n- 盛唐：造型饱满，装饰华丽，具有雍容华贵的气度。\n- 中晚唐：趋于精巧，鎏金工艺更加成熟。\n\n**鉴定要点**：\n- 看器型是否符合唐代特征。\n- 分析纹饰的题材和风格。\n- 检查工艺痕迹，唐代多为手工捶揲。\n- 注意金银的纯度和氧化层。',
    category: '历史文化',
    coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop',
    views: 6780,
    publishDate: '2023-12-15',
    author: '唐金银',
  },
];

const categories = [
  { name: '全部', icon: BookOpen, color: 'text-gold-400 bg-gold-500/20' },
  { name: '古董分类', icon: Gem, color: 'text-blue-400 bg-blue-500/20' },
  { name: '鉴定技巧', icon: SearchCheck, color: 'text-green-400 bg-green-500/20' },
  { name: '市场行情', icon: TrendingUp, color: 'text-gold-400 bg-gold-500/20' },
  { name: '收藏知识', icon: Lightbulb, color: 'text-purple-400 bg-purple-500/20' },
  { name: '历史文化', icon: History, color: 'text-cinnabar-400 bg-cinnabar-500/20' },
];

export default function WikiPage() {
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredArticles = mockArticles.filter((article) => {
    const matchCategory = selectedCategory === '全部' || article.category === selectedCategory;
    const matchSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const featuredArticles = mockArticles.slice(0, 3);
  const latestArticles = mockArticles.slice(3, 6);

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-cream-100 mb-4 text-shadow-gold">
            知识百科
          </h1>
          <p className="text-ink-400 max-w-2xl mx-auto">
            汇聚古董收藏知识，传授鉴定技巧，解析市场行情，助您成为收藏行家
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden mb-8 bg-gradient-to-r from-ink-800 via-ink-700 to-ink-800 border border-gold-500/20">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1200')] bg-cover bg-center" />
          </div>
          <div className="relative p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream-100 mb-4">
              探索中华五千年文明瑰宝
            </h2>
            <p className="text-ink-300 mb-6 max-w-2xl">
              从陶瓷玉器到书画古籍，从鉴定技巧到市场行情，为您提供最专业的古董收藏知识
            </p>
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
              <input
                type="text"
                placeholder="搜索文章、知识点..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-ink-900/80 border border-gold-500/30 rounded-lg text-cream-200 placeholder-ink-400 focus:outline-none focus:border-gold-500 transition-colors"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={cn(
                'flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-300',
                selectedCategory === category.name
                  ? 'border-gold-500 bg-gold-500/10 shadow-gold/30'
                  : 'border-gold-500/10 bg-ink-800/30 hover:border-gold-500/30'
              )}
            >
              <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', category.color)}>
                <category.icon className="w-5 h-5" />
              </div>
              <span className={cn(
                'text-sm font-medium',
                selectedCategory === category.name ? 'text-gold-400' : 'text-cream-300'
              )}>
                {category.name}
              </span>
            </button>
          ))}
        </div>

        {selectedCategory === '全部' && (
          <>
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-serif font-bold text-cream-100">
                  精选推荐
                </h2>
                <button className="flex items-center gap-1 text-sm text-gold-400 hover:text-gold-300 transition-colors">
                  查看更多 <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {featuredArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </div>

            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-serif font-bold text-cream-100">
                  最新文章
                </h2>
                <button className="flex items-center gap-1 text-sm text-gold-400 hover:text-gold-300 transition-colors">
                  查看更多 <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-4">
                {latestArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} variant="list" />
                ))}
              </div>
            </div>
          </>
        )}

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-serif font-bold text-cream-100">
              {selectedCategory === '全部' ? '全部文章' : selectedCategory}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  viewMode === 'grid' ? 'bg-gold-500/20 text-gold-400' : 'text-ink-400 hover:text-cream-300'
                )}
                title="网格视图"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  viewMode === 'list' ? 'bg-gold-500/20 text-gold-400' : 'text-ink-400 hover:text-cream-300'
                )}
                title="列表视图"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} variant="list" />
              ))}
            </div>
          )}

          {filteredArticles.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 text-ink-600 mx-auto mb-4" />
              <p className="text-ink-400">暂无相关文章</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export { mockArticles };
