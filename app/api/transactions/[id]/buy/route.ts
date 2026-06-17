import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const { id } = params;

    const transaction = await prisma.transaction.findUnique({
      where: { id },
    });

    if (!transaction) {
      return NextResponse.json({ error: '交易不存在' }, { status: 404 });
    }

    if (transaction.type !== 'FIXED') {
      return NextResponse.json({ error: '此交易不是一口价类型' }, { status: 400 });
    }

    if (transaction.status !== 'LISTED') {
      return NextResponse.json({ error: '此商品已售出或已下架' }, { status: 400 });
    }

    if (transaction.sellerId === session.user.id) {
      return NextResponse.json({ error: '不能购买自己的商品' }, { status: 400 });
    }

    const result = await prisma.$transaction(async (tx) => {
      const updatedTransaction = await tx.transaction.update({
        where: { id },
        data: {
          status: 'SOLD',
          buyerId: session.user.id,
        },
        include: {
          item: true,
          seller: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
          buyer: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
        },
      });

      await tx.item.update({
        where: { id: transaction.itemId },
        data: {
          ownerId: session.user.id,
          isForSale: false,
        },
      });

      return updatedTransaction;
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error('购买失败:', error);
    return NextResponse.json({ error: '购买失败' }, { status: 500 });
  }
}
