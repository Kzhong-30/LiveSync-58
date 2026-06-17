import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(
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
            email: true,
          },
        },
        item: {
          include: {
            owner: {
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

    if (!appraisal) {
      return NextResponse.json({ error: '鉴定记录不存在' }, { status: 404 });
    }

    if (
      session.user.role !== 'ADMIN' &&
      appraisal.applicantId !== session.user.id &&
      appraisal.expertId !== session.user.expertId
    ) {
      return NextResponse.json({ error: '无权限查看' }, { status: 403 });
    }

    return NextResponse.json(appraisal);
  } catch (error) {
    console.error('获取鉴定详情失败:', error);
    return NextResponse.json({ error: '获取鉴定详情失败' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    if (session.user.role !== 'EXPERT' && session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: '无权限操作' }, { status: 403 });
    }

    const body = await request.json();
    const { status, authenticity, eraEstimate, valueEstimate, opinion } = body;

    const appraisal = await prisma.appraisal.findUnique({
      where: { id: params.id },
    });

    if (!appraisal) {
      return NextResponse.json({ error: '鉴定记录不存在' }, { status: 404 });
    }

    if (
      session.user.role === 'EXPERT' &&
      appraisal.expertId !== session.user.expertId
    ) {
      return NextResponse.json({ error: '无权限操作此鉴定' }, { status: 403 });
    }

    const updateData: any = {};

    if (status) {
      updateData.status = status;
    }
    if (authenticity !== undefined) {
      updateData.authenticity = authenticity;
    }
    if (eraEstimate) {
      updateData.eraEstimate = eraEstimate;
    }
    if (valueEstimate !== undefined) {
      updateData.valueEstimate = parseFloat(valueEstimate);
    }
    if (opinion) {
      updateData.opinion = opinion;
    }

    if (status === 'COMPLETED') {
      updateData.completedAt = new Date();
    }

    const updatedAppraisal = await prisma.appraisal.update({
      where: { id: params.id },
      data: updateData,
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

    if (status === 'COMPLETED') {
      await prisma.expert.update({
        where: { id: appraisal.expertId },
        data: {
          appraisalCount: {
            increment: 1,
          },
        },
      });
    }

    return NextResponse.json(updatedAppraisal);
  } catch (error) {
    console.error('更新鉴定失败:', error);
    return NextResponse.json({ error: '更新鉴定失败' }, { status: 500 });
  }
}
