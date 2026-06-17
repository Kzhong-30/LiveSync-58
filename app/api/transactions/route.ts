import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';

    const where: any = {
      status: status || 'LISTED',
    };

    if (type) {
      where.type = type;
    }

    const [transactions, total] = await Promise.all([
      prisma.transaction.findMany({
        where,
        include: {
          item: {
            include: {
              appraisal: {
                select: {
                  id: true,
                  status: true,
                  authenticity: true,
                  eraEstimate: true,
                  valueEstimate: true,
                  opinion: true,
                },
              },
            },
          },
          seller: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
          bids: {
            orderBy: {
              amount: 'desc',
            },
            take: 1,
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
          },
        },
        orderBy: {
          [sortBy]: sortOrder,
        },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.transaction.count({ where }),
    ]);

    return NextResponse.json({
      transactions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('获取交易列表失败:', error);
    return NextResponse.json({ error: '获取交易列表失败' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const body = await request.json();
    const { itemId, type, price, endTime } = body;

    if (!itemId || !type || !price) {
      return NextResponse.json({ error: '缺少必要参数' }, { status: 400 });
    }

    if (!['FIXED', 'AUCTION'].includes(type)) {
      return NextResponse.json({ error: '无效的交易类型' }, { status: 400 });
    }

    if (type === 'AUCTION' && !endTime) {
      return NextResponse.json({ error: '拍卖需要设置结束时间' }, { status: 400 });
    }

    const item = await prisma.item.findUnique({
      where: { id: itemId },
      include: {
        appraisal: true,
        transaction: true,
      },
    });

    if (!item) {
      return NextResponse.json({ error: '藏品不存在' }, { status: 404 });
    }

    if (item.ownerId !== session.user.id) {
      return NextResponse.json({ error: '无权限操作此藏品' }, { status: 403 });
    }

    if (!item.appraisal || item.appraisal.status !== 'COMPLETED' || !item.appraisal.authenticity) {
      return NextResponse.json({ error: '只有经过鉴定为真品的藏品才能上架交易' }, { status: 400 });
    }

    if (item.transaction) {
      return NextResponse.json({ error: '该藏品已在交易中' }, { status: 400 });
    }

    const transactionData: any = {
      itemId,
      sellerId: session.user.id,
      type,
      price: parseFloat(price),
      status: 'LISTED',
    };

    if (type === 'AUCTION') {
      transactionData.endTime = new Date(endTime);
      transactionData.currentBid = parseFloat(price);
    }

    const transaction = await prisma.$transaction(async (tx) => {
      const newTransaction = await tx.transaction.create({
        data: transactionData,
        include: {
          item: true,
          seller: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
        },
      });

      await tx.item.update({
        where: { id: itemId },
        data: { isForSale: true },
      });

      return newTransaction;
    });

    return NextResponse.json(transaction, { status: 201 });
  } catch (error) {
    console.error('上架商品失败:', error);
    return NextResponse.json({ error: '上架商品失败' }, { status: 500 });
  }
}
