import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const expertId = searchParams.get('expertId');
    const applicantId = searchParams.get('applicantId');

    const where: any = {};

    if (status) {
      where.status = status;
    }
    if (expertId) {
      where.expertId = expertId;
    }
    if (applicantId) {
      where.applicantId = applicantId;
    }

    if (session.user.role === 'EXPERT') {
      if (session.user.expertId) {
        where.expertId = session.user.expertId;
      }
    } else if (session.user.role === 'USER') {
      where.applicantId = session.user.id;
    }

    const appraisals = await prisma.appraisal.findMany({
      where,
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
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(appraisals);
  } catch (error) {
    console.error('获取鉴定列表失败:', error);
    return NextResponse.json({ error: '获取鉴定列表失败' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const body = await request.json();
    const { expertId, itemId, images, description, fee } = body;

    if (!expertId || !images || !description || !fee) {
      return NextResponse.json({ error: '缺少必要参数' }, { status: 400 });
    }

    const expert = await prisma.expert.findUnique({
      where: { id: expertId },
    });

    if (!expert) {
      return NextResponse.json({ error: '鉴定师不存在' }, { status: 404 });
    }

    let createdItemId = itemId;
    if (!itemId) {
      const item = await prisma.item.create({
        data: {
          name: '待命名藏品',
          era: '待鉴定',
          material: '待鉴定',
          size: '待鉴定',
          origin: '待鉴定',
          description: description,
          images: images,
          ownerId: session.user.id,
          isForSale: false,
        },
      });
      createdItemId = item.id;
    }

    const appraisal = await prisma.appraisal.create({
      data: {
        itemId: createdItemId,
        applicantId: session.user.id,
        expertId: expertId,
        images: images,
        description: description,
        fee: parseFloat(fee),
        status: 'PENDING',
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

    return NextResponse.json(appraisal, { status: 201 });
  } catch (error) {
    console.error('创建鉴定申请失败:', error);
    return NextResponse.json({ error: '创建鉴定申请失败' }, { status: 500 });
  }
}
