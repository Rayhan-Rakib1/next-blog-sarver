import { Post, Prisma } from "@prisma/client";
import { prisma } from "../confiq/db";
import { asyncWrapProviders } from "async_hooks";

const getBlogStat = async () => {
  return await prisma.$transaction(async (tx) => {
    const aggregate = await tx.post.aggregate({
      _count: true,
      _sum: { view: true },
      _avg: { view: true },
      _max: { view: true },
      _min: { view: true },
    });

    const FeaturedCount = await tx.post.count({
      where: {
        isFeatured: true,
      },
    });

    const topFeatured = await tx.post.findFirst({
      where: { isFeatured: true },
      orderBy: { view: "desc" },
    });

    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);

    const lastWeekPostCount = await tx.post.count({
      where: {
        createdAt: {
          gte: lastWeek,
        },
      },
    });

    return {
      stats: {
        totalPost: aggregate._count ?? 0,
        totalViews: aggregate._sum ?? 0,
        avgViews: aggregate._avg ?? 0,
        minViews: aggregate._min ?? 0,
        maxViews: aggregate._max ?? 0,
      },
      Featured: {
        count: FeaturedCount,
        topPost: topFeatured,
      },
      lastWeekPostCount,
    };
  });
};

const createPost = async (payload: Prisma.PostCreateInput): Promise<Post> => {
  const result = await prisma.post.create({
    data: payload,
    include: {
      author: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
  return result;
};

const getAllPosts = async ({
  page = 1,
  limit = 10,
  search,
  isFeatured,
  tags,
}: {
  page?: number;
  limit?: number;
  search?: string;
  isFeatured?: boolean;
  tags?: string[];
}) => {
  const skip = (page - 1) * limit;

  const where: any = {
    AND: [
      search && { title: { contains: search, mode: "insensitive" } },

      typeof isFeatured === "boolean" && { isFeatured },
      tags && tags.length > 0 && { tags: { hasEvery: tags } },
    ].filter(Boolean),
  };

  const result = await prisma.post.findMany({
    skip,
    take: limit,
    where,
    include: {
      author: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const total = await prisma.post.count({ where });

  return {
    data: result,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getPostById = async (id: number) => {
  return await prisma.$transaction(async (tx) => {
    await tx.post.update({
      where: { id },
      data: {
        view: {
          increment: 1,
        },
      },
    });

    return await prisma.post.findUnique({
      where: { id },
      include: {
        author: true,
      },
    });
  });
};

const updatePost = async (id: number, payload: Partial<any>) => {
  return await prisma.post.update({ where: { id }, data: payload });
};
const deletePost = async (id: number) => {
  return await prisma.post.delete({ where: { id } });
};

export const PostServices = {
  getBlogStat,
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
};
