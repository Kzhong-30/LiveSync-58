import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';

const itemSchema = z.object({
  name: z.string().min(1, '藏品名称不能为空').max(100, '藏品名称不能超过100个字符').optional(),
  era: z.string().min(1, '年代不能为空').optional(),
  material: z.string().min(1, '材质不能为空').optional(),
  size: z.string().min(1, '尺寸不能为空').optional(),
  origin: z.string().min(1, '来源不能为空').optional(),
  description: z.string().min(10, '详细描述至少需要10个字符').optional(),
  images: z.array(z.string()).min(1, '至少需要上传一张图片').optional(),
  isForSale: z.boolean().optional(),
});

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const item = await prisma.item.findUnique({
      where: {
        id: params.id,
      },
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
        transaction: {
          include: {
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
              include: {
                user: {
                  select: {
                    id: true,
                    name: true,
                    avatar: true,
                  },
                },
              },
              orderBy: {
                amount: 'desc',
              },
              take: 10,
            },
          },
        },
      },
    });

    if (!item) {
      return NextResponse.json(
        { error: '藏品不存在' },
        { status: 404 }
      );
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error fetching item:', error);
    return NextResponse.json(
      { error: '获取藏品详情失败' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const validatedData = itemSchema.parse(body);

    const existingItem = await prisma.item.findUnique({
      where: {
        id: params.id,
      },
    });

    if (!existingItem) {
      return NextResponse.json(
        { error: '藏品不存在' },
        { status: 404 }
      );
    }

    const item = await prisma.item.update({
      where: {
        id: params.id,
      },
      data: validatedData,
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
      },
    });

    return NextResponse.json(item);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: '验证失败', details: error.errors },
        { status: 400 }
      );
    }

    console.error('Error updating item:', error);
    return NextResponse.json(
      { error: '更新藏品失败' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const existingItem = await prisma.item.findUnique({
      where: {
        id: params.id,
      },
    });

    if (!existingItem) {
      return NextResponse.json(
        { error: '藏品不存在' },
        { status: 404 }
      );
    }

    await prisma.item.delete({
      where: {
        id: params.id,
      },
    });

    return NextResponse.json(
      { message: '删除成功' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting item:', error);
    return NextResponse.json(
      { error: '删除藏品失败' },
      { status: 500 }
    );
  }
}
