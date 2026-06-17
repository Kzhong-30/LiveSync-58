import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const specialty = searchParams.get('specialty');
    const isVerified = searchParams.get('isVerified');

    const where: any = {};

    if (specialty) {
      where.specialties = {
        has: specialty,
      };
    }
    if (isVerified !== null && isVerified !== undefined) {
      where.isVerified = isVerified === 'true';
    }

    const experts = await prisma.expert.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
            email: true,
          },
        },
      },
      orderBy: [
        { isVerified: 'desc' },
        { rating: 'desc' },
        { appraisalCount: 'desc' },
      ],
    });

    return NextResponse.json(experts);
  } catch (error) {
    console.error('获取专家列表失败:', error);
    return NextResponse.json({ error: '获取专家列表失败' }, { status: 500 });
  }
}
