import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const expert = await prisma.expert.findUnique({
      where: { id: params.id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
            email: true,
          },
        },
        appraisals: {
          take: 5,
          orderBy: { createdAt: 'desc' },
          include: {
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
        },
        reviews: {
          take: 10,
          orderBy: { createdAt: 'desc' },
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

    if (!expert) {
      return NextResponse.json({ error: '专家不存在' }, { status: 404 });
    }

    return NextResponse.json(expert);
  } catch (error) {
    console.error('获取专家详情失败:', error);
    return NextResponse.json({ error: '获取专家详情失败' }, { status: 500 });
  }
}
