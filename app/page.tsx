import Link from 'next/link';
import {
  Gem,
  SearchCheck,
  Users,
  BookOpen,
  ArrowRight,
  Star,
  Clock,
  Eye,
  ThumbsUp,
  MessageCircle,
  Shield,
  Award,
  TrendingUp,
  ChevronRight,
} from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';

const featuredItems = [
  {
    id: '1',
    name: '清代青花瓷瓶',
    description: '乾隆年间官窑精品，保存完好，釉色温润如玉',
    price: 2880000,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20Qing%20Dynasty%20blue%20and%20white%20porcelain%20vase%2C%20antique%2C%20elegant%2C%20museum%20quality&image_size=square',
    category: '瓷器',
    era: '清代',
    views: 12580,
    isAuthentic: true,
  },
  {
    id: '2',
    name: '明代和田玉观音',
    description: '和田羊脂白玉，雕工精湛，开脸慈祥',
    price: 1580000,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20Ming%20Dynasty%20Hetian%20jade%20Guanyin%20statue%2C%20white%20jade%2C%20exquisite%20carving&image_size=square',
    category: '玉器',
    era: '明代',
    views: 8920,
    isAuthentic: true,
  },
  {
    id: '3',
    name: '宋版古籍善本',
    description: '宋代刻本《论语》，纸墨精良，传世稀少',
    price: 3200000,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20Song%20Dynasty%20ancient%20book%2C%20woodblock%20printing%2C%20classical%20Chinese%20literature&image_size=square',
    category: '古籍',
    era: '宋代',
    views: 15600,
    isAuthentic: true,
  },
  {
    id: '4',
    name: '民国紫砂茶壶',
    description: '宜兴紫砂名家作品，泥料上乘，包浆自然',
    price: 680000,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20Republic%20era%20Yixing%20purple%20clay%20teapot%2C%20master%20craftsman%2C%20traditional%20tea%20ceremony&image_size=square',
    category: '紫砂',
    era: '民国',
    views: 6750,
    isAuthentic: true,
  },
];

const featuredExperts = [
  {
    id: '1',
    name: '张明德',
    title: '国家级文物鉴定专家',
    specialty: '瓷器、玉器',
    experience: '40年',
    appraisals: 12580,
    rating: 4.9,
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elderly%20Chinese%20male%20scholar%2C%20antique%20expert%2C%20wearing%20traditional%20Chinese%20clothing%2C%20wise%20expression&image_size=square',
    description: '故宫博物院研究员，师从著名鉴定大师耿宝昌先生',
  },
  {
    id: '2',
    name: '李雅琴',
    title: '资深书画鉴定师',
    specialty: '书画、碑帖',
    experience: '35年',
    appraisals: 8920,
    rating: 4.8,
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=middle-aged%20Chinese%20female%20scholar%2C%20calligraphy%20and%20painting%20expert%2C%20elegant%20demeanor&image_size=square',
    description: '中央美术学院教授，中国书法家协会会员',
  },
  {
    id: '3',
    name: '王世英',
    title: '青铜器鉴定专家',
    specialty: '青铜器、杂项',
    experience: '38年',
    appraisals: 10250,
    rating: 4.9,
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elderly%20Chinese%20male%20archaeologist%2C%20bronze%20expert%2C%20scholarly%20appearance&image_size=square',
    description: '考古研究所研究员，参与多次重大考古发掘',
  },
  {
    id: '4',
    name: '陈思远',
    title: '珠宝玉石鉴定师',
    specialty: '珠宝、翡翠',
    experience: '25年',
    appraisals: 6780,
    rating: 4.7,
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=middle-aged%20Chinese%20male%20gemologist%2C%20jade%20expert%2C%20professional%20appraiser&image_size=square',
    description: '国家注册珠宝玉石质量检验师，GIA认证专家',
  },
];

const latestNews = [
  {
    id: '1',
    title: '2024年春季古董艺术品拍卖会圆满落幕',
    summary: '本次拍卖会总成交额突破5.8亿元，多件稀世珍品拍出天价',
    date: '2024-03-15',
    category: '拍卖资讯',
    views: 12580,
    likes: 892,
  },
  {
    id: '2',
    title: '专家解读：如何鉴别真假青花瓷',
    summary: '从胎质、釉色、纹饰三个方面入手，教你慧眼识宝',
    date: '2024-03-12',
    category: '鉴定知识',
    views: 8920,
    likes: 1256,
  },
  {
    id: '3',
    title: '清代宫廷玉器特展在京开幕',
    summary: '汇集两岸故宫博物院珍藏，展现清代玉雕艺术巅峰',
    date: '2024-03-10',
    category: '展览信息',
    views: 15600,
    likes: 2340,
  },
  {
    id: '4',
    title: '民间藏家捐赠珍贵古籍善本',
    summary: '明代孤本《永乐大典》残页入藏国家图书馆',
    date: '2024-03-08',
    category: '收藏故事',
    views: 6750,
    likes: 568,
  },
];

const stats = [
  { icon: Users, label: '注册用户', value: '50万+' },
  { icon: SearchCheck, label: '鉴定次数', value: '200万+' },
  { icon: Gem, label: '藏品数量', value: '30万+' },
  { icon: Award, label: '认证专家', value: '200+' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-gold-500/5 to-transparent" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-gold-500/10 border border-gold-500/30 rounded-full text-gold-400 text-sm">
                  <Shield className="w-4 h-4" />
                  专业权威 · 值得信赖
                </span>
              </div>
              
              <h1 className="opacity-0 animate-fade-in-up text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-cream-100 leading-tight" style={{ animationDelay: '0.2s' }}>
                传承千年文化
                <br />
                <span className="text-gold-400 text-shadow-gold">鉴宝识真</span>
              </h1>
              
              <p className="opacity-0 animate-fade-in-up text-lg text-cream-400 leading-relaxed max-w-xl" style={{ animationDelay: '0.3s' }}>
                汇聚国内顶尖文物鉴定专家，运用传统眼学与现代科技相结合的鉴定方法，为您的藏品提供专业、权威、公正的鉴定服务。
              </p>
              
              <div className="opacity-0 animate-fade-in-up flex flex-wrap gap-4" style={{ animationDelay: '0.4s' }}>
                <Link href="/appraisal" className="btn-primary inline-flex items-center gap-2 text-base">
                  立即鉴定
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/items" className="btn-secondary inline-flex items-center gap-2 text-base">
                  浏览藏品
                  <Gem className="w-5 h-5" />
                </Link>
              </div>
              
              <div className="opacity-0 animate-fade-in-up grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-gold-500/20" style={{ animationDelay: '0.5s' }}>
                {stats.map((stat, index) => (
                  <div key={stat.label} className="text-center">
                    <div className="flex justify-center mb-2">
                      <stat.icon className="w-6 h-6 text-gold-500" />
                    </div>
                    <div className="text-2xl font-serif font-bold text-gold-400">{stat.value}</div>
                    <div className="text-sm text-cream-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="opacity-0 animate-fade-in relative hidden lg:block" style={{ animationDelay: '0.3s' }}>
              <div className="relative z-10">
                <div className="chinese-border bg-ink-600/80 rounded-lg overflow-hidden">
                  <div className="aspect-[4/5] relative overflow-hidden">
                    <img
                      src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20antique%20treasures%20collection%2C%20porcelain%20vase%2C%20jade%20carving%2C%20ancient%20painting%2C%20bronze%20vessel%2C%20elegant%20display%2C%20dark%20background%20with%20golden%20lighting&image_size=portrait_4_3"
                      alt="古董珍品展示"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="seal-authentic absolute top-0 right-0 w-16 h-16 text-xs">
                        真品
                      </div>
                      <h3 className="text-xl font-serif font-bold text-cream-100 mb-2">清代乾隆青花缠枝莲纹赏瓶</h3>
                      <p className="text-gold-400 font-semibold text-lg">估价：{formatPrice(3800000)}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-gold-500/30 rounded-lg" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-gold-500/20 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-ink-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-gold-500/10 text-gold-400 text-sm rounded-full mb-4">
              精选藏品
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-cream-100 mb-4">
              稀世珍品 · 典藏精华
            </h2>
            <p className="text-cream-400 max-w-2xl mx-auto">
              精选平台优质藏品，经过专家严格鉴定，确保每一件都是传承有序的艺术瑰宝
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map((item, index) => (
              <Link
                key={item.id}
                href={`/items/${item.id}`}
                className="card group cursor-pointer opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                <div className="relative overflow-hidden rounded-t-lg aspect-square">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
                  
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-2 py-1 bg-gold-500/90 text-ink-900 text-xs font-semibold rounded">
                      {item.era}
                    </span>
                    <span className="px-2 py-1 bg-ink-800/80 text-cream-200 text-xs rounded">
                      {item.category}
                    </span>
                  </div>
                  
                  {item.isAuthentic && (
                    <div className="absolute top-3 right-3">
                      <div className="seal-authentic w-12 h-12 text-[10px]">
                        已鉴定
                      </div>
                    </div>
                  )}
                  
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-cream-300 text-sm">
                      <Eye className="w-4 h-4" />
                      {item.views.toLocaleString()}
                    </div>
                  </div>
                </div>
                
                <div className="p-5">
                  <h3 className="font-serif font-semibold text-cream-100 text-lg mb-2 group-hover:text-gold-400 transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-cream-400 text-sm mb-4 line-clamp-2 h-10">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-gold-400 font-serif font-bold text-xl">
                      {formatPrice(item.price)}
                    </span>
                    <ChevronRight className="w-5 h-5 text-cream-400 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/items" className="btn-secondary inline-flex items-center gap-2">
              查看更多藏品
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-gold-500/10 text-gold-400 text-sm rounded-full mb-4">
              鉴定专家
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-cream-100 mb-4">
              权威专家 · 专业鉴定
            </h2>
            <p className="text-cream-400 max-w-2xl mx-auto">
              平台汇聚国内外顶尖文物鉴定专家，均拥有数十年从业经验，为您提供专业可靠的鉴定服务
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredExperts.map((expert, index) => (
              <Link
                key={expert.id}
                href={`/experts/${expert.id}`}
                className="card group cursor-pointer opacity-0 animate-fade-in-up text-center p-6"
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                <div className="relative inline-block mb-4">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-3 border-gold-500/50 mx-auto group-hover:border-gold-400 transition-colors">
                    <img
                      src={expert.avatar}
                      alt={expert.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 bg-gold-gradient rounded-full">
                    <Star className="w-3 h-3 text-ink-900 fill-ink-900" />
                    <span className="text-ink-900 text-xs font-bold">{expert.rating}</span>
                  </div>
                </div>
                
                <h3 className="font-serif font-bold text-cream-100 text-xl mb-1 group-hover:text-gold-400 transition-colors">
                  {expert.name}
                </h3>
                <p className="text-gold-500 text-sm mb-2">{expert.title}</p>
                <p className="text-cream-400 text-xs mb-4 line-clamp-2 h-8">
                  {expert.description}
                </p>
                
                <div className="flex items-center justify-center gap-4 mb-4 pt-4 border-t border-gold-500/10">
                  <div>
                    <div className="text-gold-400 font-semibold">{expert.experience}</div>
                    <div className="text-cream-400 text-xs">从业年限</div>
                  </div>
                  <div className="w-px h-8 bg-gold-500/20" />
                  <div>
                    <div className="text-gold-400 font-semibold">{expert.appraisals.toLocaleString()}</div>
                    <div className="text-cream-400 text-xs">鉴定次数</div>
                  </div>
                </div>
                
                <div className="flex flex-wrap justify-center gap-1">
                  {expert.specialty.split('、').map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-ink-700 text-cream-300 text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/experts" className="btn-secondary inline-flex items-center gap-2">
              查看全部专家
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-ink-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-gold-500/10 text-gold-400 text-sm rounded-full mb-4">
              最新动态
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-cream-100 mb-4">
              行业资讯 · 收藏指南
            </h2>
            <p className="text-cream-400 max-w-2xl mx-auto">
              及时了解收藏行业最新动态，学习专业鉴定知识，分享收藏心得
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {latestNews.map((news, index) => (
              <Link
                key={news.id}
                href={`/news/${news.id}`}
                className="card group cursor-pointer opacity-0 animate-fade-in-up flex gap-6 p-6"
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-gold-500/20 text-gold-400 text-xs rounded-full">
                      {news.category}
                    </span>
                    <span className="flex items-center gap-1 text-cream-400 text-xs">
                      <Clock className="w-3 h-3" />
                      {formatDate(news.date)}
                    </span>
                  </div>
                  
                  <h3 className="font-serif font-semibold text-cream-100 text-lg mb-2 group-hover:text-gold-400 transition-colors line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-cream-400 text-sm mb-4 line-clamp-2">
                    {news.summary}
                  </p>
                  
                  <div className="flex items-center gap-6">
                    <span className="flex items-center gap-1 text-cream-400 text-sm">
                      <Eye className="w-4 h-4" />
                      {news.views.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1 text-cream-400 text-sm">
                      <ThumbsUp className="w-4 h-4" />
                      {news.likes.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1 text-cream-400 text-sm ml-auto group-hover:text-gold-400 transition-colors">
                      阅读全文
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/forum" className="btn-secondary inline-flex items-center gap-2">
              进入社区交流
              <MessageCircle className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card chinese-border p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-1 bg-gold-500/10 text-gold-400 text-sm rounded-full mb-4">
                  服务特色
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-cream-100 mb-6">
                  为什么选择
                  <span className="text-gold-400"> 鉴宝阁</span>
                </h2>
                <p className="text-cream-400 mb-8">
                  我们致力于打造最专业、最权威、最可信的古董鉴定交流平台，为广大藏友提供全方位的收藏服务。
                </p>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gold-gradient flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-ink-900" />
                    </div>
                    <div>
                      <h4 className="font-serif font-semibold text-cream-100 mb-1">权威鉴定</h4>
                      <p className="text-cream-400 text-sm">国家级专家团队，传统眼学与现代科技结合，鉴定结果权威可靠</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gold-gradient flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-6 h-6 text-ink-900" />
                    </div>
                    <div>
                      <h4 className="font-serif font-semibold text-cream-100 mb-1">透明交易</h4>
                      <p className="text-cream-400 text-sm">平台担保交易，全程资金监管，确保买卖双方权益</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gold-gradient flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-ink-900" />
                    </div>
                    <div>
                      <h4 className="font-serif font-semibold text-cream-100 mb-1">知识共享</h4>
                      <p className="text-cream-400 text-sm">海量收藏知识，专家在线答疑，助您快速提升鉴赏水平</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20antique%20appraisal%20scene%2C%20experts%20examining%20porcelain%20vase%2C%20magnifying%20glass%2C%20traditional%20Chinese%20study%20room%2C%20warm%20lighting&image_size=square_hd"
                    alt="专业鉴定服务"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-gold-gradient text-ink-900 px-6 py-4 rounded-lg shadow-gold">
                  <div className="text-3xl font-serif font-bold">99.8%</div>
                  <div className="text-sm font-medium">鉴定准确率</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-ink-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-cream-100 mb-4">
            开启您的收藏之旅
          </h2>
          <p className="text-cream-400 mb-8 max-w-2xl mx-auto">
            立即注册鉴宝阁，与百万藏友一起探索中华千年文化瑰宝
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/register" className="btn-primary inline-flex items-center gap-2 text-base">
              免费注册
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/appraisal" className="btn-secondary inline-flex items-center gap-2 text-base">
              提交鉴定
              <SearchCheck className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
