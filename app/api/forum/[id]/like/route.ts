import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { auth } from '@/lib/auth';

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json(
        { error: '请先登录' },
        { status: 401 }
      );
    }

    const post = await prisma.forumPost.findUnique({
      where: { id: params.id },
    });

    if (!post) {
      return NextResponse.json(
        { error: '帖子不存在' },
        { status: 404 }
      );
    }

    const existingLike = await prisma.postLike.findUnique({
      where: {
        postId_userId: {
          postId: params.id,
          userId: session.user.id,
        },
      },
    });

    if (existingLike) {
      await prisma.postLike.delete({
        where: { id: existingLike.id },
      });

      await prisma.forumPost.update({
        where: { id: params.id },
        data: { likes: { decrement: 1 } },
      });

      return NextResponse.json({
        message: '取消点赞成功',
        liked: false,
        likes: post.likes - 1,
      });
    } else {
      await prisma.postLike.create({
        data: {
          postId: params.id,
          userId: session.user.id,
        },
      });

      await prisma.forumPost.update({
        where: { id: params.id },
        data: { likes: { increment: 1 } },
      });

      return NextResponse.json({
        message: '点赞成功',
        liked: true,
        likes: post.likes + 1,
      });
    }
  } catch (error) {
    return NextResponse.json(
      { error: '操作失败，请稍后重试' },
      { status: 500 }
    );
  }
}
