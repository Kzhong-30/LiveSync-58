import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const transaction = await prisma.transaction.findUnique({
      where: { id },
      include: {
        item: {
          include: {
            owner: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
            appraisal: {
              include: {
                expert: {
                  include: {
                    user: {
                      select: {
                        id: true,
                        name: true,
                        avatar: true,
                      },
                    },
                  },
                },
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
        buyer: {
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
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
          },
        },
      },
    });

    if (!transaction) {
      return NextResponse.json({ error: '交易不存在' }, { status: 404 });
    }

    if (transaction.type === 'AUCTION' && transaction.endTime) {
      const now = new Date();
      if (now > transaction.endTime && transaction.status === 'LISTED') {
        const highestBid = transaction.bids[0];
        if (highestBid) {
          await prisma.$transaction(async (tx) => {
            await tx.transaction.update({
              where: { id },
              data: {
                status: 'SOLD',
                buyerId: highestBid.userId,
              },
            });
            await tx.item.update({
              where: { id: transaction.itemId },
              data: {
                ownerId: highestBid.userId,
                isForSale: false,
              },
            });
          });
          transaction.status = 'SOLD';
          transaction.buyerId = highestBid.userId;
        } else {
          await prisma.transaction.update({
            where: { id },
            data: { status: 'EXPIRED' },
          });
          transaction.status = 'EXPIRED';
        }
      }
    }

    return NextResponse.json(transaction);
  } catch (error) {
    console.error('获取交易详情失败:', error);
    return NextResponse.json({ error: '获取交易详情失败' }, { status: 500 });
  }
}
