import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { generateId } from '@/lib/utils';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const appraisal = await prisma.appraisal.findUnique({
      where: { id: params.id },
    });

    if (!appraisal) {
      return NextResponse.json({ error: '鉴定记录不存在' }, { status: 404 });
    }

    if (appraisal.applicantId !== session.user.id) {
      return NextResponse.json({ error: '无权限支付此鉴定' }, { status: 403 });
    }

    if (appraisal.status !== 'PENDING') {
      return NextResponse.json({ error: '当前状态不支持支付' }, { status: 400 });
    }

    const paymentId = `PAY_${generateId().toUpperCase()}`;

    const updatedAppraisal = await prisma.appraisal.update({
      where: { id: params.id },
      data: {
        status: 'PAID',
        paymentId: paymentId,
      },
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
        applicant: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
        item: {
          select: {
            id: true,
            name: true,
            images: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      paymentId,
      appraisal: updatedAppraisal,
      message: '支付成功',
    });
  } catch (error) {
    console.error('支付失败:', error);
    return NextResponse.json({ error: '支付失败' }, { status: 500 });
  }
}
