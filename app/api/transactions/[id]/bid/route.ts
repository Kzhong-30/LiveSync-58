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
    const body = await request.json();
    const { amount } = body;

    if (!amount) {
      return NextResponse.json({ error: '请输入出价金额' }, { status: 400 });
    }

    const bidAmount = parseFloat(amount);
    if (isNaN(bidAmount) || bidAmount <= 0) {
      return NextResponse.json({ error: '请输入有效的出价金额' }, { status: 400 });
    }

    const transaction = await prisma.transaction.findUnique({
      where: { id },
      include: {
        bids: {
          orderBy: {
            amount: 'desc',
          },
          take: 1,
        },
      },
    });

    if (!transaction) {
      return NextResponse.json({ error: '交易不存在' }, { status: 404 });
    }

    if (transaction.type !== 'AUCTION') {
      return NextResponse.json({ error: '此交易不是拍卖类型' }, { status: 400 });
    }

    if (transaction.status !== 'LISTED') {
      return NextResponse.json({ error: '此拍卖已结束或已取消' }, { status: 400 });
    }

    if (transaction.endTime && new Date() > transaction.endTime) {
      return NextResponse.json({ error: '拍卖已结束' }, { status: 400 });
    }

    if (transaction.sellerId === session.user.id) {
      return NextResponse.json({ error: '卖家不能竞拍自己的商品' }, { status: 400 });
    }

    const currentHighestBid = transaction.bids[0]?.amount || transaction.currentBid || transaction.price;
    const minBid = new Number(currentHighestBid).valueOf() * 1.02;

    if (bidAmount < minBid) {
      return NextResponse.json(
        { error: `出价必须高于当前最高价的2%，最低出价为 ¥${minBid.toFixed(2)}` },
        { status: 400 }
      );
    }

    const result = await prisma.$transaction(async (tx) => {
      const bid = await tx.bid.create({
        data: {
          transactionId: id,
          userId: session.user.id,
          amount: bidAmount,
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
        },
      });

      await tx.transaction.update({
        where: { id },
        data: {
          currentBid: bidAmount,
        },
      });

      return bid;
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('出价失败:', error);
    return NextResponse.json({ error: '出价失败' }, { status: 500 });
  }
}
