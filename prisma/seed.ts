import { PrismaClient, Role, PostCategory, TransactionType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('123456', 10);

  const user1 = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      name: '藏友小王',
      password: hashedPassword,
      role: Role.USER,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'expert@example.com' },
    update: {},
    create: {
      email: 'expert@example.com',
      name: '李鉴定师',
      password: hashedPassword,
      role: Role.EXPERT,
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
    },
  });

  const expert = await prisma.expert.upsert({
    where: { userId: user2.id },
    update: {},
    create: {
      userId: user2.id,
      specialties: ['陶瓷', '玉器', '书画'],
      bio: '从事古董鉴定工作30年，故宫博物院退休专家，国家一级鉴定师。尤其擅长明清瓷器和古代书画鉴定，著有多部专业著作。',
      fee: 500,
      rating: 4.9,
      appraisalCount: 1256,
      isVerified: true,
    },
  });

  const expert2User = await prisma.user.upsert({
    where: { email: 'expert2@example.com' },
    update: {},
    create: {
      email: 'expert2@example.com',
      name: '张教授',
      password: hashedPassword,
      role: Role.EXPERT,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    },
  });

  await prisma.expert.upsert({
    where: { userId: expert2User.id },
    update: {},
    create: {
      userId: expert2User.id,
      specialties: ['青铜器', '钱币', '杂项'],
      bio: '考古学博士，大学历史系教授，专注青铜器研究25年。多次参与国家级考古发掘项目，对先秦青铜器有深入研究。',
      fee: 800,
      rating: 4.8,
      appraisalCount: 892,
      isVerified: true,
    },
  });

  const item1 = await prisma.item.upsert({
    where: { id: 'item-001' },
    update: {},
    create: {
      id: 'item-001',
      name: '清代青花缠枝莲纹瓶',
      era: '清代乾隆',
      material: '瓷器',
      size: '高32cm，口径12cm，底径10cm',
      origin: '祖传',
      description: '此瓶造型端庄规整，通体绘青花缠枝莲纹，青花发色纯正艳丽，层次分明。底书"大清乾隆年制"六字三行篆书款，为官窑精品。保存完好，釉色温润，是难得的收藏佳品。',
      images: [
        'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=600&fit=crop',
        'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=600&h=600&fit=crop',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop',
      ],
      ownerId: user1.id,
      isForSale: true,
    },
  });

  const item2 = await prisma.item.upsert({
    where: { id: 'item-002' },
    update: {},
    create: {
      id: 'item-002',
      name: '和田白玉观音挂件',
      era: '现代',
      material: '和田玉',
      size: '高5.2cm，宽3.5cm，厚1.2cm',
      origin: '2018年购于新疆',
      description: '选用上等和田白玉籽料雕刻而成，玉质温润细腻，油性十足。雕工精细，观音面相慈祥，线条流畅。重约35克，适合佩戴收藏。',
      images: [
        'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=600&h=600&fit=crop',
        'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop',
      ],
      ownerId: user1.id,
      isForSale: false,
    },
  });

  const appraisal1 = await prisma.appraisal.upsert({
    where: { id: 'appraisal-001' },
    update: {},
    create: {
      id: 'appraisal-001',
      itemId: item1.id,
      applicantId: user1.id,
      expertId: expert.id,
      status: 'COMPLETED',
      authenticity: true,
      eraEstimate: '清代乾隆年间（约1760年）',
      valueEstimate: 880000,
      opinion: '经鉴定，此瓶为清代乾隆时期官窑真品。器型规整，青花发色纯正，具有乾隆时期典型特征。底款书写规范，胎质细腻。市场参考价约80-100万元，具有较高的收藏价值。建议妥善保管，避免阳光直射和温度剧烈变化。',
      images: [],
      description: '请老师鉴定此瓶是否为乾隆官窑真品，目前市场价值如何？',
      fee: 500,
      paymentId: 'pay_001',
      completedAt: new Date('2024-01-15'),
    },
  });

  await prisma.transaction.upsert({
    where: { id: 'trans-001' },
    update: {},
    create: {
      id: 'trans-001',
      itemId: item1.id,
      sellerId: user1.id,
      type: TransactionType.AUCTION,
      price: 680000,
      currentBid: 750000,
      endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      status: 'LISTED',
    },
  });

  await prisma.forumPost.upsert({
    where: { id: 'post-001' },
    update: {},
    create: {
      id: 'post-001',
      title: '新手请教：如何辨别青花瓷的新老？',
      content: '各位藏友好，我是刚入门的新手，最近对青花瓷很感兴趣。想请教一下大家，有什么简单的方法可以初步判断青花瓷的年代？特别是如何区分仿品和真品？希望各位老师不吝赐教，谢谢！',
      images: [],
      category: PostCategory.ASK,
      authorId: user1.id,
      views: 328,
      likes: 15,
    },
  });

  await prisma.forumPost.upsert({
    where: { id: 'post-002' },
    update: {},
    create: {
      id: 'post-002',
      title: '分享我的收藏经历 - 偶遇的宣德炉',
      content: '去年去云南旅游，在一个偏远小镇的古玩店里，偶然发现了这个宣德炉。当时店主开价不高，我看铜质和包浆都不错，就果断买下了。后来找专家鉴定，说是清代仿宣德，虽然不是明宣德，但工艺也很精湛，也算捡了个小漏。分享给大家看看~',
      images: [
        'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&h=400&fit=crop',
      ],
      category: PostCategory.SHOW,
      authorId: user1.id,
      views: 562,
      likes: 42,
    },
  });

  await prisma.forumPost.upsert({
    where: { id: 'post-003' },
    update: {},
    create: {
      id: 'post-003',
      title: '浅谈古钱币收藏的入门技巧',
      content: '很多新手朋友问我，古钱币收藏应该从哪里开始。我的建议是：1. 先从普通品入手，不要一开始就追求稀有品种；2. 多看书、多看实物，培养眼力；3. 找靠谱的渠道购买，避免买到假货；4. 注意品相，好品相的钱币升值空间更大。今天先分享这些，以后再详细讲。',
      images: [],
      category: PostCategory.SHARE,
      authorId: user2.id,
      views: 891,
      likes: 67,
    },
  });

  console.log('Seed data created successfully!');
  console.log('Test user: user@example.com / 123456');
  console.log('Test expert: expert@example.com / 123456');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
